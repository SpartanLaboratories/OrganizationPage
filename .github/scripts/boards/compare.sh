#!/usr/bin/env bash
# Compares the listed repositories with the copies on the site and decides what becomes of each copy.
# Reads GH_TOKEN, SITE_URL, BOARDS_DIR, MAX_MB (may be empty), FIRST_PUBLISH and RESEND, the list of repositories,
# and the records the site serves. Leaves build/boards/plan.json, a bare repository in build/boards/git/<name> for
# each head it fetched, and the outputs commit and work. Changes nothing on the site.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/common.sh"

board=docs/plans/org-work-board/board.json
records="$work/records"
rm -rf "$records" "$work/git"
mkdir -p "$records" "$work/git"

max_mb="${MAX_MB:-}"
resend="${RESEND:-}"
first="${FIRST_PUBLISH:-}"
[[ -z "$max_mb" || "$max_mb" =~ ^[0-9]{1,9}$ ]] ||
  fail "SPACESHIP_BOARDS_MAX_MB must be a whole number of megabytes, and it is $(shown "$max_mb")."

commit="$(git rev-parse HEAD)"
page_maker="$(git rev-parse HEAD:board-pages)"
versions="$(git rev-parse HEAD:gradle/libs.versions.toml)"
page_maker="$page_maker-$versions"
made="$(date -u +%FT%TZ)"
set_output commit "$commit"

# ---- The list of repositories

[[ -f "$board" ]] || fail "The list of repositories cannot be read: there is no $board."
jq -es 'length == 1 and (.[0] | type == "object")' "$board" > /dev/null 2>&1 ||
  fail "The list of repositories cannot be read: $board is not one JSON object."
# Compared exactly: a repository that a new format holds elsewhere would lose its copy while the run passed.
jq -e '.schema == "org-work-board/2"' "$board" > /dev/null ||
  fail "The list of repositories cannot be read: its format is $(jq -ac '.schema' "$board") and not org-work-board/2."
jq -e '(.repositories | type) == "array" and (.organizations | type) == "array"
  and all(.organizations[]; type == "object" and (.repositories | type) == "array")' "$board" > /dev/null ||
  fail "The list of repositories cannot be read: repositories or organizations is missing in $board, or is no array."
jq '[.repositories[], .organizations[].repositories[]]' "$board" > "$work/listed.json"
jq -e 'all(.[]; type == "object" and all(.owner, .name; type == "string" and . != ""))' "$work/listed.json" > /dev/null ||
  fail "The list of repositories cannot be read: an entry of $board has no owner or no name."
jq -e 'length > 0' "$work/listed.json" > /dev/null || fail "The list of repositories in $board is empty."

[[ -z "$resend" || "$resend" == all ]] ||
  jq -e --arg name "$resend" 'any(.[]; .name == $name)' "$work/listed.json" > /dev/null ||
  fail "resend is $(shown "$resend"), which is neither a listed repository nor all."

# ---- What stands on the site

# What both records have in common, and what each entry of the index's record holds.
shapes='
  def full($pattern): type == "string" and test("\\A(?:" + $pattern + ")\\z");
  def count: type == "number" and . >= 0 and . == floor;
  def id: full("[0-9a-f]{40}");
  def time: full("[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z");
  def maker: full("[0-9a-f]{40}-[0-9a-f]{40}");
  def owner: full("[A-Za-z0-9-]+");
  def name: . as $name | full("[A-Za-z0-9._-]+")
    and all(".", "..", "_site", "index.html", "record.json", "record.json.new"; . != $name);
  def own($places): full("[\\x20-\\x7e]+") and full($places) and all(split("/")[]; . != "" and . != "." and . != "..");
  def record($places): type == "object" and (.complete | type) == "boolean" and (.made | time) and (.pageMaker | maker)
    and (.files | type) == "array"
    and all(.files[]; type == "object" and (.path | own($places)) and (.size | count)
      and (.sha256 == null or (.sha256 | full("[0-9a-f]{64}"))));
  def from: (.owner | owner) and (.branch | type) == "string" and (.commit | id)
    and all(.plans, .dashboards; . == null or id);
  def standing: type == "object" and (.name | name) and (.pageMaker | maker) and (.files | count) and (.bytes | count)
    and (if .commit == null
      then (.owner | owner) and all(.branch, .plans, .dashboards, .made; . == null)
      else from and (.made | time) end);
'

rm -f "$records/index"
index_status="$(site_get record.json "$records/index")"
index=
stale=false
notice=
echo '[]' > "$work/copies-before.json"
case "$index_status" in
  404)
    if [[ "$first" != true && -n "$max_mb" ]]; then
      fail "No boards are live, but SPACESHIP_BOARDS_MAX_MB is set. If this is the first publish, start the workflow by hand with first-publish. If it is not, the record at $(site_address record.json | cut -d'?' -f1) is lost: start it the same way."
    fi
    if [[ "$first" != true ]]; then
      notice="No boards are live yet. To publish them, set the repository variable SPACESHIP_BOARDS_MAX_MB and start the workflow by hand with first-publish."
    fi
    ;;
  200)
    index="$(sha256sum < "$records/index" | cut -d' ' -f1)"
    checked=0
    jq -es "$shapes"' length == 1 and (.[0] | record("index\\.html|_site/.+") and (.copies | type) == "array"
        and all(.copies[]; standing) and (.copies | map(.name) | length == (unique | length)))' \
        "$records/index" > /dev/null 2>&1 || checked=$?
    # jq ends with 1 when the shape is another and with 5 when it cannot read the content. Any other code says nothing
    # about the record, and one begun anew would forget the copies that only it names.
    if (( checked != 0 && checked != 1 && checked != 5 )); then
      fail "The record of the boards index could not be checked."
    elif (( checked == 0 )); then
      jq '.copies' "$records/index" > "$work/copies-before.json"
      jq -e --arg maker "$page_maker" '.complete and .pageMaker == $maker' "$records/index" > /dev/null || stale=true
      if [[ "$first" == true ]]; then
        notice="Boards are live already, so first-publish changed nothing about this run."
      fi
    elif [[ "$first" == true ]]; then
      stale=true
    else
      fail "The record of the boards index on the site cannot be used. Start the workflow by hand with first-publish, which begins the record anew."
    fi
    ;;
  *) fail "The site answered $index_status for the record of the boards index, so nothing is known about what is live." ;;
esac

if [[ "$index_status" == 404 && "$first" != true ]]; then
  annotate notice "$notice"
  jq -n --arg commit "$commit" --arg made "$made" --arg maker "$page_maker" --arg boards "$BOARDS_DIR" \
    --arg resend "$resend" --arg notice "$notice" \
    '{commit: $commit, made: $made, pageMaker: $maker, boardsDir: $boards, index: null, indexStale: false,
      resend: $resend, notice: $notice, troubles: [], repositories: [], live: []}' > "$work/plan.json"
  set_output work false
  exit 0
fi
[[ -z "$notice" ]] || annotate notice "$notice"

# Every listed repository, and every copy that stands although its repository is not on the list letter for letter.
jq -n --slurpfile listed "$work/listed.json" --slurpfile before "$work/copies-before.json" '
  $listed[0] as $listed | [$listed[].name] as $names
  | ($listed | group_by(.name | ascii_downcase) | map(select(length > 1)[].name)) as $shared
  | ($listed | map({owner, name, listed: true, shared: (.name as $n | any($shared[]; . == $n))}))
    + ($before[0] | map(select(.name as $n | all($names[]; . != $n))
        | {owner, name, listed: false, shared: false}))' > "$work/entries.json"
# The fields are parted by a control character. No name can hold it, because @json writes such characters as escapes.
jq -r '.[] | [(.owner, .name | @json | .[1:-1]), .listed, .shared] | map(tostring) | join("\u001f")' "$work/entries.json" > "$work/entries.lines"
owners=() names=() listed=() shared=() refused=()
while IFS=$'\x1f' read -r an_owner a_name is_listed is_shared; do
  owners+=("$an_owner") names+=("$a_name") listed+=("$is_listed") shared+=("$is_shared")
  if valid_owner "$an_owner" && valid_name "$a_name"; then refused+=(no); else refused+=(yes); fi
done < "$work/entries.lines"

# The copies' records, eight asked for at a time, each in up to four attempts of 30 seconds. An answer that broke off is
# none, whatever its status was.
statuses=() numbers=()
: > "$work/records.curl"
for i in "${!names[@]}"; do
  statuses[i]=000
  [[ "${refused[i]}" == no ]] || continue
  numbers+=("$i")
  printf 'url = "%s"\noutput = "%s"\n' "$(site_address "${names[i]}/record.json")" "$records/$i" >> "$work/records.curl"
done
if (( ${#numbers[@]} > 0 )); then
  while read -r number status result; do
    if [[ "$result" == 0 ]]; then statuses[numbers[number]]="$status"; fi
  done < <(curl -sS --max-time 30 --retry 3 --parallel --parallel-max 8 -w '%{urlnum} %{http_code} %{exitcode}\n' \
    --config "$work/records.curl" || true)
fi

# Reads record number $1 into $records/$1.read: whether it is one (usable), whether it is of a finished copy
# (complete), and the entry it makes in the list of what stands.
read_record() {
  local checked=0
  jq -s --arg name "${names[$1]}" "$shapes"'
    if length == 1 and (.[0] | record("index\\.html|docs/.+") and from and .name == $name) then .[0]
      | {usable: true, complete: (.complete and all(.files[]; .sha256 != null)),
         entry: {owner, name, branch, commit, plans, dashboards, pageMaker,
           files: (.files | length), bytes: ([.files[].size] | add // 0), made}}
    else {usable: false, complete: false, entry: null} end' "$records/$1" 2> /dev/null > "$records/$1.read" || checked=$?
  if (( checked == 5 )); then
    echo '{"usable": false, "complete": false, "entry": null}' > "$records/$1.read"
  elif (( checked != 0 )); then
    fail "The record of the copy of ${names[$1]} could not be checked."
  fi
}

# What stands at address number $1, as in the index's record: the copy's own record when it is complete, else its
# entry in the index's record, else, when a record is served all the same, an entry without a commit.
write_standing() {
  local served=false
  [[ "${statuses[$1]}" == 200 ]] && served=true
  jq -c --argjson served "$served" --arg owner "${owners[$1]}" --arg name "${names[$1]}" --arg maker "$page_maker" \
    --slurpfile before "$work/copies-before.json" '
    if .complete then .entry
    else ([$before[0][] | select(.name == $name)][0]
      // if $served then ((.entry // {owner: $owner, name: $name, pageMaker: $maker, files: 0, bytes: 0})
          + {branch: null, commit: null, plans: null, dashboards: null, made: null}) else empty end) end' \
    "$records/$1.read" > "$records/$1.stands"
}

served=()
for i in "${!names[@]}"; do
  served[i]=
  echo '{"usable": false, "complete": false, "entry": null}' > "$records/$i.read"
  : > "$records/$i.stands"
  [[ "${refused[i]}" == no ]] || continue
  if [[ "${statuses[i]}" == 200 ]]; then
    served[i]="$(sha256sum < "$records/$i" | cut -d' ' -f1)"
    read_record "$i"
  fi
  write_standing "$i"
done
stands() { [[ -s "$records/$1.stands" ]]; }

# ---- What GitHub shows, and what becomes of each copy

# The ids of the two folders in the fetched commit, empty for one that is not there: read_trees <name> <commit>.
read_trees() {
  local list
  list="$(git -C "$work/git/$1" ls-tree "$2" docs/plans docs/dashboards)" || return 1
  plans="$(awk '$2 == "tree" && $4 == "docs/plans" { print $3 }' <<< "$list")" || return 1
  dashboards="$(awk '$2 == "tree" && $4 == "docs/dashboards" { print $3 }' <<< "$list")" || return 1
}

# Asks about one repository, and again up to twice while there is no answer: ask_patiently <owner> <name> [<number>].
# It waits ten seconds in between, or as long as GitHub asks for, up to a minute. Past the hourly limit it does not ask
# again.
# With a number, the repository is one of the list, and a public one leaves its two folders' ids too. A head that is
# the recorded commit needs no fetch.
ask_patiently() {
  local time wait recorded=
  [[ -z "${3:-}" ]] || recorded="$(jq -r 'if .usable then .entry.commit else empty end' "$records/$3.read")"
  for time in 1 2 3; do
    plans= dashboards=
    ask_github "$1" "$2"
    if [[ "$state" == public && -n "$head" && -n "${3:-}" ]]; then
      if [[ "$head" == "$recorded" ]]; then
        plans="$(jq -r '.entry.plans // empty' "$records/$3.read")"
        dashboards="$(jq -r '.entry.dashboards // empty' "$records/$3.read")"
      elif ! { fetch_commit "$1" "$2" "$head" && read_trees "$2" "$head"; }; then
        state=unanswered
      fi
    fi
    if [[ "$state" != unanswered || "$limited" == yes || "$time" == 3 ]]; then return 0; fi
    wait=10
    if [[ "$retry_after" =~ ^[0-9]{1,2}$ ]] && (( 10#$retry_after <= 60 )); then wait=$((10#$retry_after)); fi
    sleep "$wait"
  done
}

unanswered_message() { printf 'GitHub gave no usable answer about %s/%s, so its copy stays as it is.' "${owners[$1]}" "${names[$1]}"; }

states=() actions=() kinds=() messages=() branches=() commits=() plan_trees=() dashboard_trees=() candidates=()
# The public repository that is asked beside those GitHub refuses, to tell a refusal from an outage: the first listed
# one that answers as public and has a commit, or actions/checkout when none does.
control=actions/checkout
control_found=no

# trouble <number> <kind> <message>: the copy, if one stands, is left as it is.
trouble() {
  kinds[$1]="$2" messages[$1]="$3"
  if stands "$1"; then actions[$1]=keep; else actions[$1]=none; fi
}

decide_public() {
  local i="$1" usable
  branches[i]="$branch" commits[i]="$head" plan_trees[i]="$plans" dashboard_trees[i]="$dashboards"
  if [[ -z "$plans$dashboards" ]]; then
    if stands "$i"; then actions[i]=remove; fi
  elif [[ "$resend" != all && "$resend" != "${names[i]}" ]] &&
    jq -e --arg owner "${owners[i]}" --arg branch "$branch" --arg plans "$plans" --arg dashboards "$dashboards" \
      --arg maker "$page_maker" '.complete and (.entry | .owner == $owner and .branch == $branch and .pageMaker == $maker
        and (.plans // "") == $plans and (.dashboards // "") == $dashboards)' "$records/$i.read" > /dev/null; then
    commits[i]="$(jq -r '.entry.commit' "$records/$i.read")"
  else
    actions[i]=publish
    # Which files stand there is then not known, so those that have left the copy cannot be deleted.
    usable="$(jq '.usable' "$records/$i.read")"
    if [[ "${statuses[i]}" == 200 && "$usable" == false ]]; then
      kinds[i]=site messages[i]="The record of this copy on the site cannot be used, so a file that has left the copy may still stand in $BOARDS_DIR${names[i]}/. To be sure, delete that folder on the host; the next run then sends the copy anew."
    fi
  fi
}

for i in "${!names[@]}"; do
  owner="${owners[i]}" name="${names[i]}"
  states[i]= actions[i]=none kinds[i]= messages[i]= branches[i]= commits[i]= plan_trees[i]= dashboard_trees[i]=
  if [[ "${refused[i]}" == yes ]]; then
    trouble "$i" refused-name "$(shown "$owner/$name") is not a name a folder on the site can have."
  elif [[ "${shared[i]}" == true ]]; then
    trouble "$i" refused-name "Two listed repositories are named $name when letter case is ignored, and both would have the same folder."
  elif [[ "${statuses[i]}" != 200 && "${statuses[i]}" != 404 ]]; then
    trouble "$i" site "The site answered ${statuses[i]} for the record of the copy of $name, so that copy is left as it is."
  elif [[ "${listed[i]}" == false ]]; then
    actions[i]=remove
  else
    ask_patiently "$owner" "$name" "$i"
    states[i]="$state"
    case "$state" in
      public)
        if [[ "$control_found" == no && -n "$head" ]]; then control="$owner/$name" control_found=yes; fi
        decide_public "$i"
        ;;
      moved)
        trouble "$i" moved "$owner/$name is now $(shown "$place"). Correct the list, $board."
        ;;
      private-or-gone)
        if stands "$i" && [[ "$certain" == yes ]]; then
          actions[i]=remove kinds[i]=private messages[i]="$owner/$name is private, so its copy is removed."
        elif stands "$i"; then
          candidates+=("$i")
        fi
        ;;
      blocked)
        if stands "$i"; then
          candidates+=("$i")
        else
          trouble "$i" blocked "GitHub has blocked $owner/$name."
        fi
        ;;
      *) trouble "$i" unanswered "$(unanswered_message "$i")" ;;
    esac
  fi
done

# A copy whose repository GitHub refuses is removed only after three rounds, five minutes apart, in each of which
# another public repository answered as usual. An outage would otherwise remove copies.
for round in 1 2 3; do
  (( ${#candidates[@]} > 0 )) || break
  (( round == 1 )) || sleep 300
  ask_patiently "${control%/*}" "${control#*/}"
  control_state="$state" control_answers=no
  if [[ "$state" == public && -n "$head" ]]; then control_answers=yes; fi
  remaining=()
  for i in "${candidates[@]}"; do
    state=unanswered certain=no
    if [[ "$control_answers" == yes ]]; then
      ask_patiently "${owners[i]}" "${names[i]}"
    fi
    echo "Round $round of 3: ${owners[i]}/${names[i]} is $state, while $control is $control_state."
    case "$state" in
      private-or-gone | blocked) states[i]="$state"; remaining+=("$i") ;;
      *) states[i]=unanswered; trouble "$i" unanswered "$(unanswered_message "$i")" ;;
    esac
  done
  candidates=("${remaining[@]}")
done
for i in "${candidates[@]}"; do
  actions[i]=remove
  if [[ "${states[i]}" == blocked ]]; then
    kinds[i]=blocked messages[i]="GitHub has blocked ${owners[i]}/${names[i]}, so its copy is removed."
  else
    kinds[i]=private messages[i]="${owners[i]}/${names[i]} is private or gone, so its copy is removed."
  fi
done

# ---- The plan

for i in "${!names[@]}"; do
  jq -n --slurpfile entries "$work/entries.json" --argjson i "$i" --arg state "${states[i]}" --arg action "${actions[i]}" \
    --arg record "${served[i]}" --arg branch "${branches[i]}" --arg commit "${commits[i]}" \
    --arg plans "${plan_trees[i]}" --arg dashboards "${dashboard_trees[i]}" \
    --arg kind "${kinds[i]}" --arg message "${messages[i]}" '
    def known: if . == "" then null else . end;
    ($entries[0][$i] | {owner, name}) + {state: ($state | known), action: $action, record: ($record | known),
      branch: ($branch | known), commit: ($commit | known), plans: ($plans | known), dashboards: ($dashboards | known),
      files: null, bytes: null, unconverted: [],
      trouble: (if $kind == "" then null else {kind: $kind, message: $message} end)}'
  echo "$(shown "${owners[i]}/${names[i]}"): GitHub shows ${states[i]:-nothing, as it was not asked}; action ${actions[i]}." >&2
done > "$work/planned.json"

find "$records" -name '*.stands' -exec cat {} + | jq -s 'unique_by(.name)' > "$work/live.json"
[[ "$index_status" == 404 ]] || [[ "$resend" != all ]] || stale=true
jq -e --slurpfile before "$work/copies-before.json" '. == ($before[0] | sort_by(.name))' "$work/live.json" > /dev/null || stale=true

jq -s --arg commit "$commit" --arg made "$made" --arg maker "$page_maker" --arg boards "$BOARDS_DIR" --arg index "$index" \
  --argjson stale "$stale" --arg resend "$resend" --arg notice "$notice" --slurpfile live "$work/live.json" '
  {commit: $commit, made: $made, pageMaker: $maker, boardsDir: $boards,
    index: (if $index == "" then null else $index end), indexStale: $stale, resend: $resend,
    notice: (if $notice == "" then null else $notice end), troubles: [], repositories: ., live: $live[0]}' \
  "$work/planned.json" > "$work/plan.json"
set_work
