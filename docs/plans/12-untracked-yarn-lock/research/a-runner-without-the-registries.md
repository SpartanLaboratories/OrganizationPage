# A runner without the registries: showing that a build needs none

> **Corrected on 2026-12-13 by trial builds.** Two conclusions below do not hold: that Dokka asks
> `kotlinlang.org` and `docs.oracle.com` for package lists (F4), and that the check must run without
> `--offline` (F7 and the recommendation). The check has to use the switch that the jobs use. See
> [What the trial builds corrected](README.md#what-the-trial-builds-corrected).

## Question

How can a GitHub-hosted `ubuntu-24.04` runner be cut off from the npm registry, Maven Central and
the other download hosts of the build, so that a Gradle build run on it shows it needs none of
them, and how is that shown once and kept from being lost? The answer has to hold on a public
repository at no cost, without a new account, secret, mirror or third-party action; it has to leave
the job's own log, cache and artifact traffic working; and the run must neither stage nor ship
anything.

The build in question: Gradle 9.8.0, Kotlin 2.4.20 (its plugin downloads Node.js and yarn 1.22.22
and runs `yarn install`), Dokka 2.3.0, JDK 21. The three jobs are `ci.yml` `build`
(`./gradlew build :server:buildFatJar`), `ci.yml` `docs` (`./gradlew dokkaGeneratePublicationHtml`)
and `deploy-spaceship.yml` `build` (`./gradlew check :web:jsBrowserDistribution`).

## Bottom line

- **Run the Gradle command inside a network namespace that has only loopback** (option c):
  `sudo unshare --net`, bring `lo` up, drop back to the runner user, run the unchanged command. It
  is the only option that blocks every host without a list: redirect targets, hosts nobody
  thought of, IPv4 and IPv6, hard-coded addresses, and every child process (Gradle daemon, Kotlin
  daemon, Node.js, yarn). A lookup fails at once with the host's name in the message, no firewall
  or hosts-file state is left on the runner, and the steps around it (restore, save, upload) run
  outside it with the network intact. The same pattern is what Nix, Bazel and the .NET source
  build use for their offline guarantees.
- **GitHub's Linux runners allow it**: they run "using passwordless `sudo`", so `sudo unshare` and
  `ip link set lo up` work. Unprivileged `unshare` (user namespaces) is restricted by AppArmor on
  Ubuntu 24.04 and must not be relied on.
- **The hosts file (a) and a proxy (d) prove less than they look like they do.** Both are lists of
  what the author thought of. The build's host list is longer than the brief's: the Plugin Portal
  sends plugin jars to `plugins-artifacts.gradle.org`, `maven.google.com` redirects to
  `dl.google.com`, and Dokka downloads package lists from `kotlinlang.org` and `docs.oracle.com`
  while it renders. A proxy setting is also only advice: Gradle does not read `http(s)_proxy`, and
  anything that ignores the setting connects directly and passes. A firewall rule (b) is sound only
  as a per-user deny rule (`iptables -m owner`), which needs a second Unix user and leaves state
  on the runner; it adds nothing over (c).
- **`--offline` (e) does not show it.** Gradle's `--offline` uses cached modules "regardless of
  whether they are due to be checked again", and the Kotlin plugin then also passes `--offline` to
  yarn. A restored home older than a day has expired entries that a normal build asks about again;
  `--offline` hides exactly those requests. The proof run must not contain `--offline`, and the
  workflow test should forbid it.
- **Show it once with a two-job run on a topic branch, keep it with both a test and a timer.** Job
  one builds online and saves; job two restores that entry, cuts the network, and runs each of
  the three commands unchanged with the setup action in read-only mode. It reads entries and saves
  none, has no `environment`, no secrets and no deploy step. A test in `workflow-checks` can hold
  the settings that keep the proof honest (same commands, no `--offline`, read-only cache, no
  deploy surface, the cut-off wrapper present and ordered after the restore); it cannot show that
  the stored copy is complete or that the cut-off works on the runner. Only a run shows that, so a
  weekly run on `main` is what keeps it from being lost. Cost: roughly 4 to 8 runner minutes per
  repeat on current figures, free on a public repository.
- **There are no stored entries today**: the repository's cache list is empty. A run that restores
  nothing proves nothing, so the first proof must warm the entry itself in an earlier job of the
  same run.

## Findings

### F1. GitHub's Linux runners allow administrator commands

Evidence tier: established (platform documentation).
The hosted-runner reference says: "The Linux and macOS virtual machines both run using passwordless
`sudo`." (`github/docs` at `ae61b53`, updated 2026-11-16,
[source](https://github.com/github/docs/blob/ae61b5347931d74e150b780955bb1bc306518ae7/content/actions/reference/runners/github-hosted-runners.md);
rendered at
[docs.github.com](https://docs.github.com/en/actions/reference/runners/github-hosted-runners).)
The page makes no promise about the hosts file, the firewall, or IPv6; it describes none of them.
That `unshare` (util-linux), `ip` (iproute2), `setpriv` and `iptables` are installed on the image was
not read from its package list, so their presence is a gap to confirm in the first run.

Unprivileged namespaces are a different matter. Issue
[actions/runner-images#10443](https://github.com/actions/runner-images/issues/10443) ("ubuntu-24.04
Error during unshare(...): Operation not permitted", closed) shows tools that unshare as the runner
user failing on 24.04, and a commenter's workaround is to set
`kernel.apparmor_restrict_unprivileged_userns=0` through `sudo sysctl`. A pull request to change
that in the image was closed. So `unshare -r` / `--map-root-user` is not a basis; `sudo unshare
--net` needs no user namespace.

### F2. The runner is a moving target: Azure or AWS, and addresses change

Evidence tier: established (GitHub changelog, 2026-10-28).
"eligible Linux jobs may run on Amazon Web Services (AWS) in addition to Microsoft Azure", and GitHub
recommends "keeping your allowlists in sync with this endpoint [`/meta`] rather than relying on
cloud-provider-specific ranges."
([changelog](https://github.blog/changelog/2026-10-28-github-actions-adds-multi-cloud-compute-to-improve-reliability/).)
Consequences for the options: an allow-list firewall that tries to leave only GitHub's addresses open
would need constant upkeep; the same runner label can have a different `/etc/hosts` on AWS (issue
[actions/runner-images#15347](https://github.com/actions/runner-images/issues/15347), open: runners
on AWS "have /etc/hosts files that are missing the leading ip address on the last entry"), so an
append to the file must start on a fresh line. Hosted runners have had no IPv6 egress since at
least 2020 (issue [#668](https://github.com/actions/runner-images/issues/668), closed with the
infrastructure reason given in 2020); that is one source and an old one, so do not rely on it to
skip `ip6tables` or an `AAAA` entry in options (a) and (b).

### F3. What a running job must still reach

Evidence tier: established (platform documentation).
GitHub's list of domains a runner must reach
([self-hosted runner reference](https://github.com/github/docs/blob/a682515087a40f74302bb5d64dc29da833e4f63f/content/actions/reference/runners/self-hosted-runners.md),
rendered at
[docs.github.com](https://docs.github.com/en/actions/reference/runners/self-hosted-runners)):
"Needed for uploading/downloading job summaries, logs, workflow artifacts, and caches:
`results-receiver.actions.githubusercontent.com`, `*.blob.core.windows.net`"; for essential
operations `github.com`, `api.github.com`, `*.actions.githubusercontent.com`; for downloading
actions `codeload.github.com`. These are the hosts of the log stream, the cache service, artifacts and the
actions themselves.

Two consequences:

- The runner agent and the actions' own steps (checkout, setup-java, the cache restore in
  setup-gradle's main step, the cache save and job summary in its post step, `upload-artifact`) use
  those hosts, not the build's. Their processes are not children of the Gradle command, so a cut-off
  scoped to that command (a namespace) does not touch them. A cut-off scoped to the whole machine
  (hosts file, firewall) must be undone, or must avoid those names, before the later steps run.
- The build also needs `github.com` and its asset host: `services.gradle.org` redirects the
  distribution to GitHub (F4). `github.com` is therefore on both lists, so a machine-wide block of
  `github.com` is not possible, and a name-by-name list cannot separate "the build's use of GitHub"
  from "the job's use of GitHub". A namespace separates them by process.

### F4. The hosts the build can ask: the brief's list, corrected

Evidence tier: observed on 2026-12-13 by HEAD requests (redirects can change), plus source reads.
Redirect chains seen:

| Request | Answer |
|---|---|
| `plugins.gradle.org/m2/.../kotlin-gradle-plugins-bom-2.4.20.pom` | 303 to `repo.maven.apache.org/maven2/...` |
| `plugins.gradle.org/m2/.../kotlin-gradle-plugin-2.4.20.jar` | 303 to `plugins-artifacts.gradle.org/org.jetbrains.kotlin/...` |
| `plugins.gradle.org/m2/.../org.jetbrains.kotlin.multiplatform.gradle.plugin-2.4.20.pom` | 200, served itself |
| `services.gradle.org/distributions/gradle-9.8.0-bin.zip` | 307 to `github.com/gradle/gradle-distributions/releases/download/v9.8.0/...`, which answers 302 to `release-assets.githubusercontent.com` |
| `github.com/yarnpkg/yarn/releases/download/v1.22.22/yarn-v1.22.22.tar.gz` | 302 to `release-assets.githubusercontent.com` |
| `maven.google.com/androidx/...` | 301 to `dl.google.com/dl/android/maven2/...` |
| `nodejs.org/dist/v22.0.0/node-v22.0.0-linux-x64.tar.gz` | 200, no redirect |
| `registry.yarnpkg.com/left-pad`, `registry.npmjs.org/left-pad` | 200 |

The Kotlin plugin's yarn archive comes from `https://github.com/yarnpkg/yarn/releases/download`
(`BaseYarnRootExtension` at
[v2.4.20](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootExtension.kt));
Node.js comes from an Ivy repository over `nodejs.org` that the plugin sets up
(`NodeJsPluginApplier`, same tag; the base URL is `downloadBaseUrl`).

**The host list the build can ask**, to be treated as a floor and not as the answer: `plugins.gradle.org`,
`plugins-artifacts.gradle.org`, `repo.maven.apache.org`, `dl.google.com`, `maven.google.com`,
`registry.yarnpkg.com`, `registry.npmjs.org`, `nodejs.org`, `github.com`,
`release-assets.githubusercontent.com` (the older `objects.githubusercontent.com` appears in
GitHub's own list for release downloads and may still serve some), `services.gradle.org`, and, for the
`docs` job and any job that runs Dokka, `kotlinlang.org` and `docs.oracle.com`.

Dokka at [v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-subprojects/core/src/main/kotlin/org/jetbrains/dokka/defaultExternalLinks.kt)
defines external links to `https://kotlinlang.org/api/core/` and, per JDK version,
`https://docs.oracle.com/en/java/javase/${jdkVersion}/docs/api/` with
`.../element-list`; they are on by default (`enableKotlinStdLibDocumentationLink`,
`enableJdkDocumentationLink` in
[`DokkaSourceSetSpec`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/engine/parameters/DokkaSourceSetSpec.kt):
"Default is `true`"). `PackageList.download` in
[`PackageList.kt`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-subprojects/plugin-base/src/main/kotlin/org/jetbrains/dokka/base/resolvers/shared/PackageList.kt)
reacts to a failed fetch with `println("Failed to download package-list from $url, this might
suggest that remote resource is not available,...` and returns null: a print, not a logged warning,
so the repository's `failOnWarning` would not trip. Under a cut-off the `docs` job would then pass
with pages that lack the standard-library and JDK links: it passes, but it is not the same output.
That is a decision for the design (switch those links off, or accept them), not for this question;
the point here is that the cut-off run reveals the hosts the brief did not list.

Which of these a given build really asks cannot be read from documentation. Only a run through an
option that blocks everything, and logs what failed, produces the true list (F6).

### F5. How the JVM and Node.js resolve names, as far as it decides what blocks them

- **JVM.** Name look-ups go through the built-in resolver, which "does host name-to-IP address
  resolution ... through the use of a combination of local machine configuration information and
  network naming services such as the Domain Name System" (`InetAddress`,
  [Java 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/net/InetAddress.html)).
  So `/etc/hosts` is honoured. Results are cached "for a finite (implementation dependent) period"
  when no security manager is installed, and failures for 10 seconds; a daemon that resolved a name
  before the hosts file changed keeps the old address for that period. The JVM's proxy settings are
  system properties, `http.proxyHost` and `https.proxyHost`, with `http.nonProxyHosts` defaulting to
  `localhost|127.*|[::1]` (same documentation family,
  [net-properties](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/net/doc-files/net-properties.html)).
  The JVM does not read `HTTP_PROXY`-style variables; the documentation does not mention them.
- **Gradle.** "Configuring a proxy ... is done via standard JVM system properties", in
  `gradle.properties` as `systemProp.http.proxyHost` and the like
  ([networking page at v9.8.0](https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/unused/networking.adoc)).
  There is no mention of the environment variables, and the wrapper script's lack of support is a
  standing open request (issue [gradle/gradle#11065](https://github.com/gradle/gradle/issues/11065),
  "The wrapper script should honor http(s)_proxy variables"). Tier: common practice plus one open
  issue; treat the environment variables as ignored.
- **Node.js.** `dns.lookup()`, which the `http`/`net` stack uses, "is implemented as a synchronous
  call to `getaddrinfo(3)` that runs on libuv's threadpool", so it follows `nsswitch.conf`,
  `/etc/hosts` and `resolv.conf`; only `dns.resolve*()` bypasses them
  ([Node 22 API](https://nodejs.org/docs/latest-v22.x/api/dns.html)).
- **yarn 1.22.22** reaches the network through the `request` library. Its source says: "the request
  library will internally check the HTTP_PROXY and HTTPS_PROXY env vars", and a configured `proxy`
  setting overrides them (`request-manager.js` at
  [v1.22.22](https://github.com/yarnpkg/yarn/blob/740c38c3a962c30ddb344a919bbfb7065620714b/src/util/request-manager.js)).
  So the standard variables work for yarn, but not for Gradle.
- **IPv4 only in a hosts entry.** Whether the system resolver also asks DNS for an `AAAA` record
  when `/etc/hosts` has only an IPv4 line for the name was not established from a source; map both
  families (`0.0.0.0` and `::`) if the hosts-file option is used.

### F6. Option by option

| | (a) hosts file | (b) firewall | (c) network namespace | (d) proxy setting | (e) `--offline` |
|---|---|---|---|---|---|
| Covers every host, redirect targets included | Only names listed; no wildcards. Misses `plugins-artifacts.gradle.org` unless listed (F4); misses any literal IP | Per-user `owner` deny rule: yes. IP or name allow/deny lists: no (CDN and cloud addresses change, F2) | Yes, by construction | Only what honours the setting: Gradle's JVM yes (system property), yarn via env var, other children no | Not a block at all |
| IPv6, cached lookups, several addresses | Needs both families; JVM may hold a resolved address for 30 s or more | `iptables` and `ip6tables` are separate rules | Whole stack, both families; no lookup works | n/a (the proxy is asked, not the host) | n/a |
| How fast a request fails, and does the log name the host | Immediate `Connection refused` to `127.0.0.1`/`0.0.0.0`; the Java message names the host and the redirect target | `REJECT` is immediate (`icmp-port-unreachable` by default); `DROP` waits for a time-out | Immediate: `lo`-only, so DNS has no server and connect has no route; names the host (`UnknownHostException`, `getaddrinfo ENOTFOUND <host>`) | Immediate `Connection refused` to the proxy; message names the proxy and the URL | Gradle: "No cached version ... available for offline mode"; yarn: an error naming the URL |
| Loopback | untouched | Rule must exclude `lo` | `lo` exists but is **down** in a new namespace and must be raised (Bazel and Nix both do) | untouched (`nonProxyHosts` default holds `127.*`) | untouched |
| Inherited by daemon, Node.js, yarn | Machine-wide, so yes | Machine-wide per user, so yes | Yes, children of the command inherit the namespace | Only if the setting reaches the process | Gradle passes it to yarn; not to a Kotlin daemon or Node.js |
| Left behind on the runner | A hosts entry (must be removed, or harmless) | A rule (remove it) | Nothing | Nothing | Nothing |
| Needs | `sudo` | `sudo`, second Unix user | `sudo` | none | none |

Details behind the cells:

- **Namespace.** `unshare --net` creates "a new network namespace"
  ([unshare(1)](https://man7.org/linux/man-pages/man1/unshare.1.html)). The loopback interface is
  down in it; Bazel's sandbox raises it on purpose (`SetupNetworking` in `linux-sandbox-pid1.cc`:
  "When running in a separate network namespace, enable the loopback interface") and so does Nix
  (`linux-derivation-builder.cc`: "Initialise the loopback interface."). The Gradle client talks to
  its daemon, and Kotlin's compiler daemon and the Ktor tests talk to localhost, so `ip link set lo
  up` must run inside the namespace. Because `unshare --net` run through `sudo` makes the command
  root, the command must drop back to the runner user (`setpriv --reuid ... --init-groups`, or
  `sudo -u`) or later steps meet root-owned files in the workspace and the Gradle home; the .NET
  pipeline that uses `sudo -E --preserve-env=HOME unshare -n` follows its build with a step that
  hands the staging folder back to the current user. `sudo` resets `PATH` and the environment
  (`JAVA_HOME` from setup-java is set through the job environment), so the wrapper has to pass
  `PATH`, `JAVA_HOME`, `HOME` and the `GITHUB_*` variables on explicitly; this is the usual
  pitfall and is untested here (Gaps).
- **Daemons.** A Gradle daemon started inside the namespace listens on the namespace's loopback; a
  client outside it cannot reach it. The daemon should therefore be stopped inside the wrapper (run
  `./gradlew --stop` in the same namespace, or use `--no-daemon`) so nothing outlives the step, and
  setup-gradle's post step starts clean. Untested here (Gaps).
- **Firewall.** The `owner` match "is only valid in the OUTPUT and POSTROUTING chains"
  ([iptables-extensions](https://ipset.netfilter.org/iptables-extensions.man.html)); it matches by
  the socket's owner. A rule such as "reject everything the build user sends out except on `lo`"
  catches every host and every child, but the build then has to run as a user other than the one
  the runner and the cache action use, with the workspace and Gradle home ownership problems that
  come with it, or by group with `--suppl-groups`. It leaves a rule on the VM. Compared with (c) it
  has the same effect and more moving parts. A system-wide rule that leaves only GitHub's hosts open
  fails on F2 and on the `github.com` overlap (F3).
- **Hosts file.** `getaddrinfo` reads the file on each lookup, so edits take effect at once for new
  lookups. Pointing names at `0.0.0.0` or `127.0.0.1` gives an immediate refusal. It also edits a
  file the platform manages (F2: sporadically malformed on AWS-hosted runners). Its weakness is
  completeness (F4), not mechanism.
- **Proxy.** Cooperative. It also shapes the error: the failing connection is to the proxy. The one
  advantage is that no `sudo` is needed.
- **`--offline`.** See F7.

### F7. `--offline` does not prove the same thing

Evidence tier: established (Gradle documentation and source; Kotlin plugin source).

- Gradle: "The `--offline` command-line switch instructs Gradle to use dependency modules from the
  cache, regardless of whether they are due to be checked again. When running with `offline`,
  Gradle will not attempt to access the network for dependency resolution"
  ([dependency caching at v9.8.0](https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/dependency-management/dependency_caching.adoc)).
- By default the cache times its entries: `DefaultCachePolicy` sets dynamic versions, changing
  modules and "missing" artifacts to `SECONDS_IN_DAY` (24 hours)
  ([`DefaultCachePolicy` at v9.8.0](https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolutionstrategy/DefaultCachePolicy.java)).
  A home restored after a quiet week holds entries past that age. A normal build asks a repository
  about them again; with `--offline` it does not. A pass with `--offline` therefore does not show
  that a normal build, with the registries gone, would pass. This is the failure the work is meant
  to rule out. The other way round: a normal build that is cut off at the network and passes shows
  more than `--offline` does; it can fail where `--offline` passes.
- The Kotlin plugin forwards the switch: `KotlinNpmInstallTask.resolve()` does `if (isOffline)
  add("--offline")` at
  [v2.4.20](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/tasks/KotlinNpmInstallTask.kt).
  yarn then refuses every request itself (`offlineNoRequests` in `request-manager.js`: error
  `cantRequestOffline`), so a package missing from yarn's folder fails with its URL, a useful
  diagnostic, but any request the build would make for another reason is also silenced.
- `--offline` has a legitimate place as a fallback inside the real jobs; the questions on that are
  answered elsewhere. As the proof it is not enough.

### F8. Yarn's own offline detection, and retries, inside a namespace

Evidence tier: source read, `yarn` v1.22.22.
`network.isOffline()` in
[`network.js`](https://github.com/yarnpkg/yarn/blob/740c38c3a962c30ddb344a919bbfb7065620714b/src/util/network.js)
looks at `os.networkInterfaces()` and calls the machine offline when only loopback addresses exist,
which is the case in a `lo`-only namespace. In `request-manager.js`, `ENOTFOUND` with a machine that
was offline at start is "possibly an offline error" and the request is queued and retried every 3
seconds up to `maxRetryAttempts = 5`. So a package yarn does need fails after about 12 seconds with
`getaddrinfo ENOTFOUND registry.yarnpkg.com`-style text and an info line about trouble with the
network connection, not after a long time-out. (A full-length yarn failure message was not captured
on a runner; see Gaps.) Yarn also warns "networkWarning" at start in that situation, harmless.

### F9. The order a job can follow

Evidence tier: established (setup-gradle v5.0.2 `action.yml`).
`gradle/actions` `setup-gradle` restores in its main step and saves in a `post` step with
`post-if: '!cancelled()'`
([action.yml at v5.0.2](https://github.com/gradle/actions/blob/v5.0.2/setup-gradle/action.yml));
its `cache-read-only` input defaults to true for any branch other than the default branch ("existing
entries will be read from the cache but no entries will be written") and can be set explicitly. Its
cache key tries, in order, the exact commit, the job and matrix, the job, and "Any previous key for
this cache on the current OS"
([`cache-key.ts` at v5.0.2](https://github.com/gradle/actions/blob/v5.0.2/sources/src/caching/cache-key.ts)),
so a job in a separate workflow file still falls back to an entry another job saved on the same
operating system, which is how the restored entries in this repository have always been found.
`validate-wrappers` defaults to true and `cache-cleanup` to `on-success`; both are steps of the
action, outside the build command. So the order is: checkout, setup-java, setup-gradle (restore)
online, then **one** step that runs the Gradle command in the namespace, then the post steps
(save, summary) online again. With the namespace scoped to the Gradle step nothing needs undoing.

If the proof job's setup-gradle is read-only it saves nothing, so the proof cannot overwrite a good
entry; the cleanup before a save never runs there either.

### F10. What entries exist, and what a proof run restores

Evidence tier: observed 2026-12-13.
`gh api repos/<repo>/actions/caches` shows no active cache entries (`active_caches_count` 0). The
last two `ci.yml` runs that were read (49139312652 and 49067956015, both 2026-12-13) show `Setup
Gradle` taking 0 to 2 seconds, too short to restore a half-gigabyte entry, and show `Build and test`
at about 2m 3s to 2m 28s and `API docs (Dokka)` at about 1m 27s to 1m 53s on an empty home. A proof run started now would
restore nothing. It must either begin with a job that builds online and saves an entry, or it
proves only that an empty home cannot build offline.

### F11. What a repeated run costs

Evidence tier: documentation plus observed timings.
"The use of standard GitHub-hosted runners is free: In public repositories"
([billing page](https://github.com/github/docs/blob/8e7396e5e2e02bac9caba10c8d944f938bcd9b52/content/billing/concepts/product-billing/github-actions.md)).
The repository is public (`gh repo view`: visibility PUBLIC), so minutes cost nothing.
Counting the run times above for a restored home (shorter than the empty-home figures): one pass of
three commands in three jobs takes about 4 to 8 minutes of runner time (the empty-home timings above
are the upper end), and two to two and a half minutes of wall clock if the jobs run side by side. A
weekly timer is then about 16 to 35 runner minutes a month. These are estimates from the two runs. Adding the proof as a second job after a job that refreshes the stored copies adds
the wall clock of one job (2 to 2.5 minutes) to that run and no cost; it cannot undo a save, since
entries cannot be changed once saved, so it can only report a bad copy. A timer also has the
platform's rule that a scheduled workflow in a public repository is switched off after 60 days
without repository activity; that rule and its remedy belong to the question on keeping packages,
and are not repeated here.

A `workflow_dispatch`-only workflow cannot be started from a topic branch while it is absent from
the default branch: "To trigger the `workflow_dispatch` event, your workflow must be in the default
branch"
([docs, `manually-run-a-workflow.md`](https://github.com/github/docs/blob/8bb6f524aab1d0c2573c0ae3bb0c70b528c4e30b/content/actions/how-tos/manage-workflow-runs/manually-run-a-workflow.md);
the repository's own deploy workflow carries the same note in a comment). So the first run on a
topic branch has to be triggered by `push` or `pull_request` on that branch, for example a
`pull_request` trigger limited by `paths` to the proof workflow's own file.

### F12. What a test that only reads the workflow files can hold

Evidence tier: this repository's `workflow-checks` and the nature of the facts.
`workflow-checks` reads workflow text line by line (no YAML parser on the test classpath;
`DeployWorkflow.lines` and `runBlockOf`), has two levels (`gating`: reads the text, e.g.
`DeployPushFilterTest`; `integration`: runs a step's `run:` body in bash over a fixture, e.g.
`StagingMarkingTest`, skipped when no bash is found), and registers the workflow folder as a test
input. A proof job fits that shape.

A text test **can** hold these facts:

1. The three proof commands are character-for-character those of the real jobs (`./gradlew build
   :server:buildFatJar`, `./gradlew dokkaGeneratePublicationHtml`, `./gradlew check
   :web:jsBrowserDistribution`), so the proof cannot drift from the jobs it vouches for. This is the
   most valuable check.
2. The command is run through the cut-off wrapper (the `unshare --net` line) and never outside it;
   the wrapper raises `lo` and drops privileges before the command.
3. `--offline`, `org.gradle.offline` and a proxy setting do not appear in the proof workflow, in
   `gradle.properties` or in the wrapper, so the proof is not weakened.
4. Step order: checkout, setup-java and setup-gradle come before the cut-off step; the cut-off step
   is the only step that runs Gradle; nothing that needs the network (a download) sits inside it.
5. `setup-gradle` in the proof job has `cache-read-only: true`; the job has `permissions: contents:
   read`, no `environment:`, no `secrets.`, no `upload-artifact`, no FTP action and no `needs` on a
   deploy job; the file is not `deploy-spaceship.yml` or `publish-docs.yml`. This is "nothing that is
   added deploys" as a testable rule.
6. The triggers: what the first-run trigger is, whether the timer exists and where (default branch
   only).
7. The cut-off wrapper can be run in a `integration`-level test where the machine is Linux with
   `sudo -n` available: assert that a lookup fails, that `127.0.0.1` still connects, and that the
   command runs as the invoking user; skipped on Windows, like the staging test's bash check.
   This proves the mechanism, not the build.

A text test **cannot** show:

- that the stored entry is complete (that depends on what setup-gradle saved, the yarn folder, the
  clean-up before saving, and on what the build asks for today);
- that the runner allows `sudo unshare` and `ip` today (a platform fact that can change with an
  image), or that `lo` comes up;
- that the build asks nothing of the network, the host list, or that nothing in a new dependency
  update breaks the guarantee;
- that the proof ran recently, or passed at all.

So the test holds the settings (the work's done condition for the tests), a run holds the claim.

## How comparable projects do it

- **Nix** builds ordinary derivations in a new network namespace: "The private network namespace
  ensures that the builder cannot talk to the outside world (or vice versa). It only has a private
  loopback interface. (Fixed-output derivations are not run in a private network namespace to allow
  functions like fetchurl to work.)" The builder sets `CLONE_NEWNET` and brings `lo` up
  (`linux-derivation-builder.cc`, [NixOS/nix at `c2a373b`](https://github.com/NixOS/nix/blob/c2a373b920ccf9d51e083b9fe414cbc2f1bd4009/src/libstore/linux/build/linux-derivation-builder.cc)).
  The exception for fixed-output downloads mirrors this repository's warm phase.
- **Bazel** `linux-sandbox` sets `CLONE_NEWNET` (`linux-sandbox.cc`) and, when asked for a network
  namespace with loopback, enables `lo`: `SetupNetworking` in
  [`linux-sandbox-pid1.cc` at `0a161aa`](https://github.com/bazelbuild/bazel/blob/0a161aac2469a6eb0c7e262cfb94647afd504659/src/main/tools/linux-sandbox-pid1.cc).
  The point is the same: network off, loopback on.
- **.NET's source build (`dotnet/dotnet`)** runs its "offline" jobs in an Azure pipeline with
  `customPreBuildArgs="$customPreBuildArgs sudo -E --preserve-env=HOME unshare -n"`, so the build
  command is prefixed by `sudo unshare -n`, and a following step restores ownership of the staging
  folder
  ([`vmr-build.yml` at `e53e4f9`](https://github.com/dotnet/dotnet/blob/e53e4f97ba5dfcdf165de9af4dd3fe8dc51d61d7/eng/pipelines/templates/jobs/vmr-build.yml)).
  This is the closest example of the shape recommended here: CI on a hosted Linux agent, `sudo`,
  `unshare -n`, the unchanged build command, and the environment passed through `sudo`. Its
  pipeline does not bring `lo` up; the .NET build apparently does not need loopback, while Gradle
  does.
- **Debian** policy forbids network access in required build targets ("required targets must not
  attempt network access", Policy 4.7.4.1,
  [section 4.9](https://www.debian.org/doc/debian-policy/ch-source.html)), and its build daemons
  enforce it by building without a network. One source, not read to the code level here.
- **A tool-level switch** (Cargo `--offline`/`--frozen`, Go `GOFLAGS=-mod=mod GOPROXY=off`, Maven
  `-o`, Gradle `--offline`) is the usual "we support offline builds" test in project CI, and is
  exactly the weak form F7 describes: it shows the build can run offline when told to, not that it
  never has to ask.
- **Egress-blocking actions for GitHub Actions** exist but come from outside GitHub and the
  `gradle` organisation, so they are excluded here, and they need a list of allowed hosts (the
  failure mode of F2/F4).

## Pitfalls & regrets

- **A list is a promise only about what was listed.** `plugins-artifacts.gradle.org` (Gradle
  plugin jars) and Dokka's two documentation hosts are not on the brief's list. Hosts-file and
  proxy options pass silently when the build reaches an unlisted host. They are also the options
  that must be kept in step with the build.
- **Loopback is down in a new namespace.** Everything on localhost (Gradle's daemon connection, the
  Kotlin daemon, the Ktor tests) fails until `lo` is raised; this looks like a registry problem and
  is not.
- **Root-owned files.** `sudo unshare` runs the command as root unless the wrapper drops to the
  runner user; files left owned by root break the later steps (including the cache save).
- **The environment does not cross `sudo` by itself**: `PATH`, `JAVA_HOME`, `HOME`, `GITHUB_*`.
- **Passing offline with fewer features.** The `docs` job under the cut-off drops the external
  links (F4) and still passes; a human reading "passed offline" should know the output differs.
- **A proof that restores nothing.** There are no entries today (F10). Proving after an online
  build in the same job proves only that a warm disk builds offline, not that the saved copy is
  complete; a separate job that restores what a first job saved is the form that proves the copy.
- **`--offline` as the proof** (F7), including the case that yarn is also told `--offline`.
- **A machine-wide block that outlives its step.** A hosts or firewall edit that is not undone in an
  `if: always()` step changes the machine for the post steps.
- **A pull request that changes a dependency cannot pass an offline run** restored from `main`'s
  entry, because the new package is not stored yet. The repeated proof belongs on `main` (timer),
  not on every pull request.

## Recommendation for this repo

Use `sudo unshare --net` as the cut-off, and put it in a proof workflow of its own that runs the
three real commands unchanged:

1. **The workflow** (one file, own name, e.g. "OrganizationPage Offline Check"): `permissions:
   contents: read`, no `environment`, no secrets, no upload of the site, no FTP action. Two jobs per
   run: a `warm` job (the three commands online, `cache-read-only: false`, so entries are saved in
   the run's own scope) and a `cut-off` job that `needs: warm`, restores with `cache-read-only:
   true`, and runs each command inside the wrapper (a matrix of the three commands, or three steps).
   On `main`, the timer variant skips `warm` and restores the entry the refreshing run saved.
2. **The wrapper**, in outline: `sudo unshare --net -- sh -c '<ip link set lo up; exec setpriv
   --reuid/--regid/--init-groups as the runner user, env PATH/JAVA_HOME/HOME passed on, the Gradle
   command>'`, then `./gradlew --stop` inside it. One short script under `.github/` that the three
   uses share, so the test can run it.
3. **One-time proof on a topic branch**: trigger it by a `pull_request` limited by `paths` to the
   workflow's own file, so no code on `main` is needed and nothing deploys; read and save entries
   only in the pull request's own scope. Read the log of the `cut-off` job for any failure naming
   a host; that list is the true host list (F4). Fix by adding the stored copy, not by adding the
   host to an allowance. Record the run number in the work's documentation.
4. **Keep it**: tests in `workflow-checks` for facts 1 to 6 and, when `sudo -n` is available on the
   machine, 7 in F12; and the weekly run on `main`, because completeness of the stored copy can only
   be shown by running it. The timer's cost is small (F11); if the owner wants no timer, the tests
   alone keep the settings but not the claim.

The obvious cheaper choices are rejected: `--offline` shows too little (F7); a hosts file or a proxy
shows only what was listed (F4, F5, F6); a firewall rule leaves state and needs a second Unix user.

In Kotlin, a test would read the proof workflow beside the other workflow files (a small
generalisation of `DeployWorkflow`, keyed by file name), find each step by its `name:`, compare the
`run:` lines of the three jobs to those of the proof, and assert absences (`--offline`, `proxy`,
`environment:`, `secrets.`). The integration test would reuse `Bash.executable` and `assumeTrue`
for Linux with passwordless `sudo`.

## Load-bearing claims

1. GitHub's Linux runners allow `sudo` without a password. Quote: "The Linux and macOS virtual
   machines both run using passwordless `sudo`."
   Source: [`github-hosted-runners.md`](https://github.com/github/docs/blob/ae61b5347931d74e150b780955bb1bc306518ae7/content/actions/reference/runners/github-hosted-runners.md),
   `github/docs` at `ae61b53` (2026-11-16).
2. A running job must reach the cache, log and artifact hosts. Quote: "Needed for uploading/downloading
   job summaries, logs, workflow artifacts, and caches:" followed by
   `results-receiver.actions.githubusercontent.com` and `*.blob.core.windows.net`.
   Source: [self-hosted runner reference](https://docs.github.com/en/actions/reference/runners/self-hosted-runners)
   (checked 2026-12-13).
3. Hosted Linux jobs may run on AWS or Azure, and GitHub advises against address lists. Quote:
   "eligible Linux jobs may run on Amazon Web Services (AWS) in addition to Microsoft Azure" and
   "We recommend keeping your allowlists in sync with this endpoint rather than relying on
   cloud-provider-specific ranges."
   Source: [GitHub changelog, 2026-10-28](https://github.blog/changelog/2026-10-28-github-actions-adds-multi-cloud-compute-to-improve-reliability/).
4. Unprivileged user namespaces are restricted on `ubuntu-24.04`. Quote (a commenter's workaround):
   "A workaround for job run is to disable `kernel.apparmor_restrict_unprivileged_userns`".
   Source: [actions/runner-images#10443](https://github.com/actions/runner-images/issues/10443)
   (closed; 2026-12-13).
5. Nix builds in a namespace with only loopback. Quote: "The private network namespace ensures that
   the builder cannot talk to the outside world (or vice versa). It only has a private loopback
   interface."
   Source: [`linux-derivation-builder.cc`](https://github.com/NixOS/nix/blob/c2a373b920ccf9d51e083b9fe414cbc2f1bd4009/src/libstore/linux/build/linux-derivation-builder.cc),
   `NixOS/nix` at `c2a373b`.
6. Bazel enables loopback in the network namespace it creates. Quote: "When running in a separate
   network namespace, enable the loopback interface".
   Source: [`linux-sandbox-pid1.cc`](https://github.com/bazelbuild/bazel/blob/0a161aac2469a6eb0c7e262cfb94647afd504659/src/main/tools/linux-sandbox-pid1.cc),
   `bazelbuild/bazel` at `0a161aa`.
7. .NET's source build runs its offline builds under `sudo unshare -n` in CI. Quote:
   `customPreBuildArgs="$customPreBuildArgs sudo -E --preserve-env=HOME unshare -n"`.
   Source: [`vmr-build.yml`](https://github.com/dotnet/dotnet/blob/e53e4f97ba5dfcdf165de9af4dd3fe8dc51d61d7/eng/pipelines/templates/jobs/vmr-build.yml),
   `dotnet/dotnet` at `e53e4f9`.
8. Gradle's `--offline` skips expiry checks. Quote: "The `--offline` command-line switch instructs
   Gradle to use dependency modules from the cache, regardless of whether they are due to be checked
   again."
   Source: [`dependency_caching.adoc`](https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/dependency-management/dependency_caching.adoc),
   Gradle v9.8.0.
9. Gradle's default entry lifetimes are one day. Quote: `private static final Action<ArtifactResolutionControl>
   DEFAULT_MISSING_ARTIFACT_RULE = artifactResolutionControl -> { if
   (artifactResolutionControl.getCachedResult() == null) {
   artifactResolutionControl.cacheFor(SECONDS_IN_DAY, TimeUnit.SECONDS);`
   Source: [`DefaultCachePolicy.java`](https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolutionstrategy/DefaultCachePolicy.java),
   Gradle v9.8.0.
10. Kotlin's plugin passes `--offline` to yarn. Quote: `if (isOffline) add("--offline")`.
    Source: [`KotlinNpmInstallTask.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/tasks/KotlinNpmInstallTask.kt),
    Kotlin v2.4.20.
11. Gradle takes proxy settings from JVM properties. Quote: "Configuring a proxy (for downloading
    dependencies, for example) is done via standard JVM system properties."
    Source: [`networking.adoc`](https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/unused/networking.adoc),
    Gradle v9.8.0. The wrapper does not read the variables: issue title "The wrapper script should
    honor http(s)_proxy variables",
    [gradle/gradle#11065](https://github.com/gradle/gradle/issues/11065) (open, 2026-12-13).
12. yarn 1.22.22 honours the proxy variables through `request` and refuses requests under
    `--offline`. Quote: "the request library will internally check the HTTP_PROXY and HTTPS_PROXY
    env vars." and `return Promise.reject(new MessageError(this.reporter.lang('cantRequestOffline',
    params.url)));`
    Source: [`request-manager.js`](https://github.com/yarnpkg/yarn/blob/740c38c3a962c30ddb344a919bbfb7065620714b/src/util/request-manager.js),
    yarn v1.22.22.
13. yarn treats a loopback-only machine as offline and retries lookups every 3 seconds. Quote:
    "// found a possible remote ip" with `LOCAL_IPS = ['127.0.0.1', '::1']` in `isOffline()`, and
    `setTimeout(() => { ... this.execute(opts); } }, 3000);` in `initOfflineRetry()`, with
    `this.maxRetryAttempts = 5;`.
    Source: [`network.js`](https://github.com/yarnpkg/yarn/blob/740c38c3a962c30ddb344a919bbfb7065620714b/src/util/network.js)
    and `request-manager.js` (same commit).
14. Node.js resolves names through `getaddrinfo`. Quote: "it is implemented as a synchronous call to
    getaddrinfo(3) that runs on libuv's threadpool".
    Source: [Node.js v22 `dns` documentation](https://nodejs.org/docs/latest-v22.x/api/dns.html)
    (v22.24.0).
15. The JVM caches lookups. Quote: "When a security manager is not installed, the default behavior is
    to cache entries for a finite (implementation dependent) period of time. The result of
    unsuccessful host name resolution is cached for a very short period of time (10 seconds)".
    Source: [`InetAddress`, Java 21](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/net/InetAddress.html).
16. Dokka fetches package lists from the web and only prints on failure. Quote:
    `println("Failed to download package-list from $url, this might suggest that remote resource is
    not available,` and `ExternalDocumentationLink("https://kotlinlang.org/api/core/")`.
    Source: Dokka v2.3.0,
    [`PackageList.kt`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-subprojects/plugin-base/src/main/kotlin/org/jetbrains/dokka/base/resolvers/shared/PackageList.kt)
    and [`defaultExternalLinks.kt`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-subprojects/core/src/main/kotlin/org/jetbrains/dokka/defaultExternalLinks.kt).
17. setup-gradle restores in the main step, saves in a post step that runs unless cancelled, is
    read-only off the default branch, and falls back to any entry on the same operating system.
    Quote: "When 'true', existing entries will be read from the cache but no entries will be
    written." and "Any previous key for this cache on the current OS".
    Source: [`action.yml`](https://github.com/gradle/actions/blob/v5.0.2/setup-gradle/action.yml) and
    [`cache-key.ts`](https://github.com/gradle/actions/blob/v5.0.2/sources/src/caching/cache-key.ts),
    `gradle/actions` v5.0.2.
18. Standard hosted runners cost nothing in a public repository. Quote: "The use of standard
    {% data variables.product.github %}-hosted runners is free:" with the list item "In public
    repositories".
    Source: [`github-actions.md`](https://github.com/github/docs/blob/8e7396e5e2e02bac9caba10c8d944f938bcd9b52/content/billing/concepts/product-billing/github-actions.md),
    `github/docs` at `8e7396e`.
19. `workflow_dispatch` needs the workflow on the default branch. Quote: "To trigger the
    `workflow_dispatch` event, your workflow must be in the default branch."
    Source: [`manually-run-a-workflow.md`](https://github.com/github/docs/blob/8bb6f524aab1d0c2573c0ae3bb0c70b528c4e30b/content/actions/how-tos/manage-workflow-runs/manually-run-a-workflow.md),
    `github/docs` at `8bb6f52`.
20. The Plugin Portal sends plugin jars to a second host. Quote (response header seen 2026-12-13):
    `location: https://plugins-artifacts.gradle.org/org.jetbrains.kotlin/kotlin-gradle-plugin/2.4.20/...`
    after `HTTP/1.1 303 See Other`.
    Source: `curl -I https://plugins.gradle.org/m2/org/jetbrains/kotlin/kotlin-gradle-plugin/2.4.20/kotlin-gradle-plugin-2.4.20.jar`,
    2026-12-13. A redirect observation, which can change.
21. The `owner` match is limited to output chains. Quote: "This match is only valid in the OUTPUT
    and POSTROUTING chains."
    Source: [iptables-extensions](https://ipset.netfilter.org/iptables-extensions.man.html) (checked
    2026-12-13).

## Gaps

- **Nothing here was run on a hosted runner.** Not run: `sudo unshare --net` with `ip link set lo
  up`; the drop back to the runner user; passing `PATH`, `JAVA_HOME` and `HOME` through `sudo`
  (the runner's `sudoers` setup was not read); the Gradle and Kotlin daemons inside the
  namespace and their stop; Chrome/karma in `:web:jsBrowserTest` under `check`. The recommendation
  is built on the pattern Nix, Bazel and .NET use and on the documented sudo right; the first run
  is the test of it.
- **Presence of `unshare`, `ip`, `setpriv` and `iptables` on the `ubuntu-24.04` image** was not read
  from the image's package list; they are standard Ubuntu packages, but that is not a source.
- **How fast Gradle itself fails** on an unresolvable host, and the exact text of its message, were
  not captured; the retries of Gradle's downloads are researched under the question on trying again.
  The expectation (a `UnknownHostException` naming the host, seconds not minutes) comes from the
  namespace's mechanism and yarn's source, not from a Gradle log.
- **The glibc behaviour for a hosts line with only an IPv4 address** (does `getaddrinfo` still ask
  DNS for `AAAA`) was not established; irrelevant to the recommended option.
- **Whether `jsBrowserTest` or webpack touch a network** under `check` was not tested.
- **Node.js's own opt-in for proxy environment variables** (Node 22 and later) was only partly read
  (the page's `proxyEnv` part); yarn does not depend on it, since it uses `request`.
- **The stored entry's contents**: whether Node.js and yarn archives and yarn's package folder
  are in what setup-gradle saves by default (`caches`, `notifications`) is the subject of the
  question on which entries serve which job; the proof run will show it by failing on the missing
  piece, but this report does not predict it.
- **Egress-blocking actions from other authors** were not studied; they are excluded by the rule on
  authors.
- **Debian's enforcement** is cited from Policy text only; I did not read sbuild or the buildd
  configuration.
- **Redirect targets** (F4) are as observed on 2026-12-13; Gradle, Maven Central, GitHub and Google
  change CDN arrangements, which is a further reason to prefer a block that needs no list.
