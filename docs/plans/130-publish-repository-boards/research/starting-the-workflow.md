# Starting the workflow, and what happens when runs are late, overlap or are cut off

## Question

How does a workflow of this repository learn that another repository's boards changed, and what
becomes of its runs when they start late, overlap or are stopped partway?

An answer has to fit these facts about the work:

- Nothing is added to the other repositories, and no new key or password is used.
- Whoever lands a change to the two folders in a listed repository starts the workflow through the
  API. This repository's own landings start it by themselves. A check asked for twice an hour is the
  fallback, and the workflow can also be started by hand. The copies go live without staging.
- Many starts can come close together, and a start with nothing to publish has to end quickly.
- A run reads the present state of every listed repository, so it does not depend on which event
  started it.
- A repository that cannot be copied keeps its last good copy, the others are still updated, and the
  run ends as failed.

All findings were read on 29 December 2026.

## Bottom line

- **A timed check can be asked for but not relied on.** GitHub says a timed run can be late or
  dropped and states no bound. In late 2026 the measured lateness ranges from minutes to many hours,
  depending on the repository. So the start through the API at each landing is the normal way, sent
  by whoever lands the change with a credential of their own, and `schedule` picks up what that start
  missed.
- **A push in another repository cannot start a workflow here** while nothing is added there. Use
  `schedule`, `push` (for this repository's `docs/plans/` and `docs/dashboards/`) and
  `workflow_dispatch`, which serves the start at a landing and the start by hand. Ask for two off-peak
  minutes, `cron: '23,53 * * * *'`.
- **A burst of landings loses nothing.** Every run reads the present state, so the next run to begin
  publishes all that has landed by then, and the ones after it find nothing to do.
- **Use two jobs.** A short `check` job compares the repositories with what the live site says it
  holds. The `publish` job runs only when something differs, and carries the concurrency group
  (`cancel-in-progress: false`, `queue: max`). Idle runs end as successful and never touch the queue.
- **Limit the upload step, not only the job.** A step that runs out of time **fails**. A job that runs
  out of time is **cancelled**, which is not a failed run. The limit must be well above the longest
  first upload, because a cut-off upload records nothing and the next run sends it all again.
- **Report partial failure from one job.** Record each repository's outcome, upload the rest, then end
  with one step that exits 1, with a table in the job summary and a single `::error::` line. Only 10
  error annotations are kept per step, fewer than the 14 repositories.
- **Publish the "what is live" record last, in its own step.** If it travels inside the main upload, a
  cut-off run can leave a record claiming work that never arrived.

## Findings

Evidence tiers: **consensus** (GitHub's documentation, a specification or the source of the software
itself), **common practice** (what established projects visibly do), **one source** (an opinion or a
single measurement).

### F1. Nothing in another repository starts a workflow here by itself

**Consensus.** GitHub [lists what triggers a workflow](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows):
events in the workflow's own repository, outside events sent as `repository_dispatch`, scheduled
times, and manual starts. The apparent exceptions:

| Candidate | Why it does not do it |
|---|---|
| `workflow_run` | Chains a workflow to another workflow's run. It is one of the repository events above. |
| `workflow_call` | The other repository calls a workflow, which then [runs in the caller's context](https://docs.github.com/en/actions/reference/workflows-and-actions/reusable-workflows), not here. It needs a file in that repository. |
| `repository_dispatch`, `workflow_dispatch` | Somebody has to send an authenticated request. The sender needs a credential that can write to this repository. |
| The other repository's `GITHUB_TOKEN` | Its [permissions are limited to its own repository](https://docs.github.com/en/actions/concepts/security/github_token). |
| Organization ruleset workflows | They run only on `pull_request`, `pull_request_target` and `merge_group`, [as part of the other repository's pull requests](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets#require-workflows-to-pass-before-merging), and block direct pushes there. |
| Organization webhooks | They [send an HTTP request to a URL](https://docs.github.com/en/webhooks/about-webhooks). Something at that URL has to hold a credential and call GitHub. |
| GitHub App | Its [webhook](https://docs.github.com/en/webhooks/types-of-webhooks#github-app-webhooks) also needs a receiver that runs somewhere. |

**Newer (public preview, 18 December 2026):** a workflow can authenticate as a
[GitHub App through OIDC](https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)
with no stored private key. It does not change the answer: every sending repository still needs a
workflow, and the preview covers one organization, while the listed repositories belong to two.

### F2. Starting through the API

**Consensus.** [Dispatch endpoint](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event)
and [repository dispatch endpoint](https://docs.github.com/en/rest/repos/repos#create-a-repository-dispatch-event),
with [fine-grained permissions](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens):

| Call | Fine-grained token | Classic token |
|---|---|---|
| `POST /repos/{owner}/{repo}/actions/workflows/{file}/dispatches`, body `{"ref":"main"}` | **Actions: write** | `repo` |
| `POST /repos/{owner}/{repo}/dispatches`, body `{"event_type":"…"}` | **Contents: write** | `repo` |

- Use `workflow_dispatch`. It needs the narrower permission (it cannot change the code) and is also
  the **Run workflow** button. `repository_dispatch` adds nothing for this work.
- With API version `2026-03-10` the dispatch call [answers `200` with the run's ID and URLs](https://docs.github.com/en/rest/about-the-rest-api/breaking-changes).
  A request with no version header gets `2022-11-28`, where it answers `204` unless
  [`return_run_details`](https://github.blog/changelog/2026-02-19-workflow-dispatch-api-now-returns-run-ids/) is sent.
- A `GITHUB_TOKEN` of **this** repository with `actions: write` can dispatch, because
  `workflow_dispatch` is exempt from the rule that
  [`GITHUB_TOKEN` events start no runs](https://docs.github.com/en/actions/concepts/security/github_token).
- In a `schedule` or `push` run the `inputs` context does not exist. `inputs.republish` evaluates to
  an empty string, and the input's `default` is not applied. Test `inputs.republish == true`, never
  `inputs.republish == false`: an empty value and `false` both
  [compare as `0`](https://docs.github.com/en/actions/reference/workflows-and-actions/expressions#operators).
- A dispatch can name any branch. Keep the guard the existing workflows use,
  `if: github.ref == 'refs/heads/main'`.
- A dispatch starts nothing until
  [the workflow file is on the default branch](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch).
- In a dispatch that sends no inputs, an input's `default` does apply
  ([dispatch endpoint](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event)).
- A start at a landing and a start by hand are the same event. A run cannot tell them apart, so
  anything reserved for a person has to be an input that the landing's start leaves out.

### F3. How good a timed run is

**Consensus.** [The `schedule` event](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
can be delayed at busy times, above all at the start of an hour, and at high load queued jobs may be
dropped. The shortest interval is 5 minutes. No lateness bound is given. A
[`timezone` key](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onschedule)
exists now (March 2026) and does not matter for a check that runs around the clock.

**One source each.** Recent measurements disagree widely:

| Measurement | Period, schedule | Lateness | Missed |
|---|---|---|---|
| [Probe repository's raw data](https://github.com/unitwakes/cron-latency/blob/7481ac8426014fd1270d0a3d91bef6e6658df38d/data/2026-12.csv), computed for this report | 22 to 27 Dec 2026, five minutes of every hour | median 40 min, 90th percentile 54, worst 71 | 0 of 720 |
| The same probe, [newer data](https://github.com/unitwakes/cron-latency/blob/main/data/2026-12.csv) | 28 Dec 2026 | median 47 min, worst 87 | 0 of 120 |
| The same | 29 Dec 2026, the first 14 times, to 02:30 UTC | median 114 min, worst 129 | none of these |
| [One hourly scraper](https://dev.to/ji_ai/github-actions-cron-is-best-effort-17-of-336-hourly-runs-never-fired-4ole) | 2 weeks before 15 Nov 2026, `0 * * * *` | median 11 min, worst 47 | 17 of 336 (2 after moving to `:17`) |
| [Four public repositories](https://hyperping.com/blog/how-to-monitor-github-actions-scheduled-workflows) | 7 days in Oct 2026, every 15 min | median 7.4 min, longest gap 137 | 36% of slots |
| [One repository, twice a day](https://www.loopwerk.io/articles/2026/github-actions-schedule-reliability/) | to 9 Dec 2026 | median 7 h 48 min | 6 of 56 |
| [392 public workflows, daily](https://dev.to/nsakenov/how-late-do-github-actions-cron-jobs-run-320c) | 16 Nov to 15 Dec 2026 | two groups: 92 workflows within 15 min, 280 over 6 h | not measured |

The scraper and the four repositories credit each run to the time just before it, so their methods
cannot show a delay longer than their own interval, 60 and 15 minutes.

The same Loopwerk article quotes GitHub Support: a "known, platform-side issue" since late May 2026
with delays of minutes to several hours and some runs dropped, for which "improvements are in
progress... unable to share an ETA". No GitHub changelog entry, status notice, availability report or
documentation page saying so was found, and none gives a figure for lateness. GitHub's
[service level agreement](https://github.com/customer-terms/github-online-services-sla) (June 2026)
counts from the moment a trigger fired, so it says nothing about a late timed run.

- **A dropped run costs time, not data.** The next run reads the present state.
- **The minute.** GitHub advises avoiding the start of the hour. The probe data shows no useful
  difference between `:00`, `:07`, `:17`, `:30` and `:47`, and neither does the daily study. The
  scraper saw a large one. Avoiding `:00` is free and documented, but it is not a fix.
- **Two times an hour** gives two chances per hour and costs little when the check is cheap (standard
  runners are free for public repositories). It does not bound the delay: in the probe data all
  five minutes are late by similar amounts.

### F4. Overlapping starts

**Consensus.** [Concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency):

- Default (`queue: single`): one running, one pending. A third start **cancels the pending one** and
  takes its place. The running one is untouched while `cancel-in-progress` is `false`. The replaced
  run or job is recorded as cancelled.
- [`queue: max`](https://github.blog/changelog/2026-05-07-github-actions-concurrency-groups-now-allow-larger-queues/)
  (May 2026): up to 100 wait and nothing is replaced. It cannot be combined with
  `cancel-in-progress: true`.
- Order is not guaranteed in either mode.

**Does a replaced start lose anything?** No repository data, because the survivor reads everything
again. It loses its **inputs**: a waiting manual start with "republish everything" that is replaced by
a timed run is gone. It also leaves a grey cancelled entry that reads like trouble.

**A burst of landings.** Under `queue: max` one run works and the others wait, up to 100. Under the
default one run works, one waits, and each new start replaces the waiting one. In both, the next run
to begin publishes every change that has landed by then, so waiting is no longer in one than in the
other. The runs behind it find nothing to do and end after the comparison. A start turned away
because 100 already wait loses nothing either. `queue: max` keeps a manual start's input and gives
each start a result of its own to look at; the default leaves the cancelled entries. What bounds the
number of starts is the token's 1,000 API requests an hour: a run that asks once for each of the 14
repositories leaves room for about 70.

**Workflow group or job group.** A group on the workflow holds back the whole run, check included,
and an idle timed run then competes for the one pending place. A group on the `publish` job lets every
check run at once and admits only runs with something to upload. The job must then look again when it
starts, because the run ahead of it may already have published the same change. A group on a job
covers that job alone, so a workflow that uploads in several jobs needs the group on the whole
workflow; with `queue: max` no run then competes for a single place.

### F5. Time limits

**Consensus** (documentation, and the runner's source at `v2.339.1`, 16 December 2026).

- A job's [`timeout-minutes`](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idtimeout-minutes)
  defaults to 360, and at the limit GitHub **cancels** the job.
- A step's `timeout-minutes` ends the step as **failed**, with the error
  `The action '…' has timed out after N minutes.`
  ([`StepsRunner`](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Worker/StepsRunner.cs)).
  Later steps with `if: ${{ !cancelled() }}` still run and can report it.
- A limit on a step that `uses:` a composite action reaches the steps inside it, which get the time
  that remains
  ([`ExecutionContext.CreateEmbeddedChild`](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Worker/ExecutionContext.cs)).
  So it can be set on the `spaceship-deploy` step without changing the action.
- The process gets `SIGINT`, after 7.5 s `SIGTERM`, after another 2.5 s the process tree is killed
  ([cancellation reference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-cancellation),
  [`ProcessInvoker`](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Sdk/ProcessInvoker.cs)).
- [`FTP-Deploy-Action` at `v4.4.0`](https://github.com/SamKirkland/FTP-Deploy-Action/tree/v4.4.0) is
  a Node action, and no `SIGINT` or `SIGTERM` handler appears in its bundled `dist/index.js`. Node's
  [default is to exit](https://nodejs.org/docs/latest-v24.x/api/process.html#signal-events), so the
  upload stops at once, possibly in the middle of a file.
- What that leaves behind is in
  [the upload action research](../../8-docs-only-deploy-skip/research/ftp-deploy-nested-sync.md): the
  sync record is written last, so the next run compares with the old record and sends again what the
  stopped run had sent. Deletions not yet made are made then.

### F6. Partial failure

**Consensus.**

- **One job that loops** is the plain shape: every repository's outcome is collected, the good ones
  are uploaded, and a last step exits 1. Two steps need care. The collecting step must not exit
  non-zero for one bad repository, or the upload is skipped. Steps after an upload need
  `if: ${{ !cancelled() }}`, or a failed upload hides the report.
- **A matrix** needs [`fail-fast: false`](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idstrategyfail-fast)
  (the default, `true`, cancels the siblings). A job that `needs` the matrix is
  [skipped after a failure](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idneeds)
  unless its `if` says otherwise, and `needs.<job>.result` gives one result for the whole matrix, not
  per repository. A matrix with
  [no values is an error](https://github.com/actions/runner/blob/v2.339.1/src/Sdk/WorkflowParser/Conversion/WorkflowTemplateConverter.cs),
  so a matrix built from a list that may be empty needs an `if`.
- **`continue-on-error` is the wrong tool.** On a job it lets the run pass. On a step it turns the
  step's failure into a pass unless a later step checks the step's `outcome`.
- **Annotations.** The runner keeps 10 errors, 10 warnings and 10 notices per step, each cut at 4,096
  characters ([`ExecutionContext.AddIssue`](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Worker/ExecutionContext.cs)).
- **Job summary.** [1 MiB per step, 20 step summaries per job](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands#step-isolation-and-limits).
  Going over fails the summary upload, not the step.
- **Who hears.** For a timed workflow GitHub notifies
  [its creator, or whoever last changed the cron line](https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs).
  Someone who asks for failures only is not told about cancelled runs.

### F7. A cheap run when nothing changed

**Consensus.** A first job writes an output and the later job has
`if: needs.check.outputs.publish == 'true'`. A [skipped job reports success](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions),
so the run is green. Outputs are strings, so compare with `'true'`.

What the check compares against has to survive between runs. The live site is the honest place, as
`publish-info.json` already is for this repository's documents: it needs no permission, no cache
(which expires) and no commit.

## How comparable projects do it

**Common practice.** Sites built from other repositories either poll, or have each source send a
dispatch with a credential.

- **[Homebrew/formulae.brew.sh](https://github.com/Homebrew/formulae.brew.sh/blob/1a3def6a7981a02a7948e71532f140e6b6bef1f7/.github/workflows/tests.yml)**
  rebuilds pages from other repositories on `schedule` (`*/15`), `push` and `workflow_dispatch`, with
  `timeout-minutes: 20` on its jobs. A second timed workflow,
  [`stuck-deploy.yml`](https://github.com/Homebrew/formulae.brew.sh/blob/1a3def6a7981a02a7948e71532f140e6b6bef1f7/.github/workflows/stuck-deploy.yml)
  (`7,37 * * * *`), compares the **served** file with the deploys that reported success, and its
  comment warns that overlapping push and scheduled runs can deploy out of order.
- **[electron/website](https://github.com/electron/website/blob/0a01a4e57756ca35732192cd6b231f7bbb7ace36/.github/workflows/update-docs.yml)**
  is started by `repository_dispatch` (`types: [doc_changes]`) from the source repository, keeps
  `workflow_dispatch` with a `sha` input as the manual route, serializes with
  `concurrency: update-docs`, and holds GitHub App credentials for it.
- **[netdata/learn](https://github.com/netdata/learn/blob/d4d7b4da09d2f2196060e462de25509ade5183ef/.github/workflows/ingest.yml)**
  collects other repositories' documents on `schedule` (`10 8-23/3 * * *`, every third hour),
  `push` with a path filter, and `workflow_dispatch`.

## Pitfalls & regrets

- **Believing the cron line.** Nothing reports a run that was never created. The only visible sign is
  the age of the live record, so show on `/boards/` when each copy was last made and checked.
- **A job limit as the only limit.** The run ends cancelled, not failed, and a later step cannot
  report it as a failure.
- **An upload limit near the normal time.** Each run is stopped, records nothing, starts over, and
  never finishes.
- **The record inside the main upload.** The action uploads new and changed files in its own order, so
  the record can arrive before the files it describes.
- **A key that only watches the repositories.** A change to the code that makes the pages would not
  republish anything. The record needs an identifier of that code too.
- **A forbidden file that stays for days.** If the record holds only the published commit, every timed
  run finds a difference and downloads everything again. Record the refused commit too, so the check
  can report it without the work.
- **Checking out the triggering commit.** `actions/checkout` defaults to the commit of the event. A run
  that waited, or was re-run, would publish this repository's older boards. Read this repository's
  default-branch head like any other's.
- **One error line per repository.** The eleventh is dropped from the run's page.
- **Quiet disabling.** A public repository's timed workflows are switched off after 60 days without
  activity
  ([finding F3 of the research on keeping packages](../../12-untracked-yarn-lock/research/keeping-packages-between-runs.md)).

## Recommendation for this repo

Name the workflow "OrganizationPage Boards Publish", following the existing names.

```yaml
on:
  schedule:
    - cron: '23,53 * * * *'
  push:
    branches: [main]
    paths: ['docs/plans/**', 'docs/dashboards/**']   # also covers org-work-board/board.json
  workflow_dispatch:
    inputs:
      republish:
        description: Publish every repository even if nothing changed
        type: boolean
        default: false

permissions:
  contents: read

jobs:
  check:
    if: ${{ github.ref == 'refs/heads/main' }}
    runs-on: ubuntu-24.04
    timeout-minutes: 5
    outputs:
      publish: ${{ steps.compare.outputs.publish }}

  publish:
    needs: check
    if: ${{ needs.check.outputs.publish == 'true' }}
    runs-on: ubuntu-24.04
    timeout-minutes: 75
    concurrency:
      group: publish-boards
      cancel-in-progress: false
      queue: max
    # steps: compare again; collect (exits 0 when one repository fails);
    # upload (timeout-minutes: 60); publish the record; report (if: !cancelled(), may exit 1)
```

- **Triggers as above.** The dispatch at each landing publishes a change at once. It needs **Actions:
  write** on this repository from whoever lands the change, and nothing stored here or there.
  `schedule` is the only route that asks nothing of anyone, so it is the fallback; it is late, so the
  pages should say when they were made. A landing whose start fails loses nothing: the next start or
  the timed check publishes it. An outside clock calling the dispatch API would add a stored token and
  a machine to run it for little gain, so it is not part of this design.
- **`queue: max`, unlike `publish-docs.yml`.** That workflow has no inputs, so a replaced run loses
  nothing. Here a manual start can carry one, and each queued run that finds its work done ends after
  the second comparison.
- **Time limits.** At the measured 0.4 s per file and 0.3 to 1 s per new folder, about 1,800 files in
  900 folders (the copies plus one page per document) take roughly 17 to 27 minutes. A 60-minute
  step limit and a 75-minute job limit leave that room. These are estimates to revisit after the first
  upload. If the upload is split into several steps, give each a limit and keep the job's above their
  sum.
- **The record.** Publish it after every upload, in a step of its own, holding per repository the
  published commit (or the two folders' tree ids), any refused commit, the list itself, an identifier
  of the page-making code, and the time.
- **The check in shell, the work in Kotlin.** The check needs only `curl`, `git` and `jq`, so an idle
  run downloads no JDK or packages, and the `workflow-checks` module can run the step as committed, as
  it does for the staging checks. In the publishing code a sealed outcome per repository (copied,
  removed, kept with a reason), made by `runCatching` around each one, keeps one failure from stopping
  the rest and gives the report a single list to print.
- **Standing refusal with nothing else to publish.** The `check` job exits 1 with the annotation, so
  the run is failed without downloading anything. When something else needs publishing, `check`
  succeeds and the `publish` job's last step reports both.
- **Report.** A summary table of every repository, one `::error::` naming the failed ones, exit 1.

## Load-bearing claims

1. "These events can be: Events that occur in your workflow's repository; Events that occur outside of
   GitHub and trigger a `repository_dispatch` event on GitHub; Scheduled times; Manual" (list items
   joined here).
   [Workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows), 29 Dec 2026.
2. "The token's permissions are limited to the repository that contains your workflow."
   [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token), 29 Dec 2026.
3. "`workflow_dispatch` and `repository_dispatch` events always create workflow runs."
   [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token), 29 Dec 2026.
4. "OAuth tokens and personal access tokens (classic) need the repo scope to use this endpoint."
   [Create a workflow dispatch event](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event).
   The fine-grained table lists `POST …/actions/workflows/{workflow_id}/dispatches` as `write` under
   "Repository permissions for "Actions"" and `POST /repos/{owner}/{repo}/dispatches` as `write` under
   "Contents":
   [permissions](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens), 29 Dec 2026.
5. "The properties in the `inputs` context are defined in the workflow file. They are only available
   in a reusable workflow or in a workflow triggered by the `workflow_dispatch` event" and "If you
   attempt to dereference a nonexistent property, it will evaluate to an empty string."
   [Contexts](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts#inputs-context), 29 Dec 2026.
6. "High load times include the start of every hour. If the load is sufficiently high enough, some
   queued jobs may be dropped."
   [schedule](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), 29 Dec 2026.
7. "Since late May 2026, scheduled workflows have been experiencing delays ranging from minutes to
   several hours, and when scheduler load is high enough, some queued runs are dropped entirely rather
   than just delayed." GitHub Support as quoted by
   [Loopwerk](https://www.loopwerk.io/articles/2026/github-actions-schedule-reliability/), 9 Dec 2026.
   One secondhand source.
8. "This repo's workflow is scheduled at minutes **:00, :07, :17, :30 and :47** of every hour." The
   figures (720 of 720, median 40 min) are computed from `created_at` minus `nominal_utc` for 22 to 27
   December.
   [Probe at `7481ac8`](https://github.com/unitwakes/cron-latency/tree/7481ac8426014fd1270d0a3d91bef6e6658df38d). One source.
9. "On four public workflows scheduled every 15 minutes, only 64% of slots got a run over 7 days, with
   a median start delay of 7.4 minutes."
   [Hyperping](https://hyperping.com/blog/how-to-monitor-github-actions-scheduled-workflows), 8 Oct 2026. One source.
10. "By default, any existing `pending` job or workflow in the same concurrency group will be canceled
    and the new queued job or workflow will take its place."
    [Concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency), 29 Dec 2026.
11. "`max`: Up to 100 jobs or workflow runs can be `pending` in the concurrency group. When the queue
    is full, any additional jobs or workflow runs are canceled." Same page. Available on github.com
    since 7 May 2026
    ([changelog](https://github.blog/changelog/2026-05-07-github-actions-concurrency-groups-now-allow-larger-queues/)).
12. "Since the actual start time of a job or run may vary, ordering is not guaranteed." Same page as 10.
13. "The maximum number of minutes to let a job run before GitHub automatically cancels it. Default:
    360"
    [Job `timeout-minutes`](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idtimeout-minutes), 29 Dec 2026.
14. `step.ExecutionContext.Error($"The action '{step.DisplayName}' has timed out after {timeoutMinutes} minutes.");`
    followed by `step.ExecutionContext.Result = TaskResult.Failed;`
    [`StepsRunner.cs`](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Worker/StepsRunner.cs), `v2.339.1`.
15. "composite steps inherit the timeout from the parent" (code comment).
    [`ExecutionContext.cs`](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Worker/ExecutionContext.cs), `v2.339.1`.
16. "If the process doesn't exit within 7500 ms, the runner will send `SIGTERM/Ctrl-Break` to the
    process, then wait for 2500 ms for the process to exit."
    [Cancellation](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-cancellation), 29 Dec 2026.
17. "'SIGTERM' and 'SIGINT' have default handlers on non-Windows platforms that reset the terminal
    mode before exiting with code 128 + signal number."
    [Node.js 24](https://nodejs.org/docs/latest-v24.x/api/process.html#signal-events).
18. `private const int _maxCountPerIssueType = 10;`
    [`ExecutionContext.cs`](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Worker/ExecutionContext.cs), `v2.339.1`.
19. "each step is restricted to a maximum size of 1MiB."
    [Job summaries](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands#step-isolation-and-limits), 29 Dec 2026.
20. "A job that is skipped will report its status as "Success"."
    [Conditions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions), 29 Dec 2026.
21. "`jobs.<job_id>.strategy.fail-fast` applies to the entire matrix." and "This property defaults to
    `true`."
    [fail-fast](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idstrategyfail-fast), 29 Dec 2026.
22. Of `workflow_dispatch`: "This event will only trigger a workflow run if the workflow file exists on
    the default branch."
    [Events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch), 29 Dec 2026.
23. "Any default properties configured in the workflow file will be used when `inputs` are omitted."
    [Create a workflow dispatch event](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event), 29 Dec 2026.

## Gaps

- **How late this repository's timed runs will be is unknown.** It has no timed workflow yet, GitHub
  publishes no figure, and the outside measurements differ by two orders of magnitude. After the
  workflow lands, a week of `created_at` times against the cron line measures it. Only the fallback
  depends on the answer.
- No GitHub sentence says in so many words that another repository's push cannot start a workflow. It
  follows from the list of triggers (claim 1) and the token's scope (claim 2). That `workflow_run` is
  confined to one repository is likewise read from that list.
- The community discussions about timed-run delays refused to load (`403`) and were not read.
- GitHub's documentation says a timed-out job is cancelled. No run of one was observed.
- The upload times above are scaled from smaller uploads and were not tried. `queue: max` was not
  tried either.
