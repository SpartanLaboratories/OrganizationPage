#!/usr/bin/env bash
# Fetches docs/plans and docs/dashboards of every repository the plan publishes, byte for byte as committed.
# Reads GH_TOKEN and build/boards/plan.json. Leaves the files in build/boards/source/<name>/docs/, the plan brought
# up to date and the output work. A repository that cannot be fetched, or that holds a file that must not be
# published, becomes a trouble of its own: its last copy stays, and the others go on.
set -euo pipefail
here="$(dirname "${BASH_SOURCE[0]}")"
source "$here/common.sh"
rm -rf "$work/source"
mkdir -p "$work/source" "$work/git"

# Names what the tree listing alone shows must not be published, as one JSON string for each path: what is no regular
# file, and a path with anything but printable ASCII, with a backslash or "##[", or with a part that is empty, "." or
# ".." or ends with a space.
refused_entries='
  split("\u0000") | map(select(. != "") | {mode: .[:6], path: .[index("\t") + 1:]})
  | map(select((.mode != "100644" and .mode != "100755") or (.path | test("\\A[\\x20-\\x7e]+\\z") | not)
      or (.path | test("\\\\|##\\[")) or (.path | split("/") | any(. == "" or . == "." or . == ".." or endswith(" ")))))
  | .[].path'

# Leaves the commit in $work/git/<name>, taking up what the comparison fetched: have_commit <owner> <name> <commit>.
# Up to three fetches, ten seconds apart. The repository leaves out the files' contents, and git would ask GitHub for a
# missing object by itself, one at a time and outside these attempts. With GIT_NO_LAZY_FETCH, here and below, it fails
# instead.
have_commit() {
  local time
  if GIT_NO_LAZY_FETCH=1 git -C "$work/git/$2" cat-file -e "$3^{tree}" 2> /dev/null; then return 0; fi
  for time in 1 2 3; do
    if fetch_commit "$1" "$2" "$3"; then return 0; fi
    (( time == 3 )) || sleep 10
  done
  return 1
}

# Fetches the contents of every listed file in one request: have_contents <name>, with the ids in $work/wanted.
# One attempt, which is stopped after 300 seconds.
have_contents() {
  timeout 300 git -C "$work/git/$1" -c fetch.negotiationAlgorithm=noop -c fetch.fsckObjects=true fetch --quiet \
    --no-tags --no-write-fetch-head --recurse-submodules=no --filter=blob:none --stdin origin < "$work/wanted"
}

# take <owner> <name> <commit>: writes the repository's files. When it cannot, $kind and $message say why. It is
# called as a condition, where a command that fails ends nothing by itself, so each one's failure is asked for.
# The contents get up to three attempts, ten seconds apart, the later two over a repository fetched anew.
take() {
  local bare="$work/git/$2" target="$work/source/$2" time taken=no meta path id found
  kind=fetch message="The files of $1/$2 could not be fetched from GitHub or checked."
  have_commit "$1" "$2" "$3" || return 1
  GIT_NO_LAZY_FETCH=1 git -C "$bare" ls-tree -r -z --full-tree "$3" docs/plans docs/dashboards > "$work/listing" || return 1
  found="$(jq -Rsa "$refused_entries" "$work/listing")" || return 1
  refuse "$1/$2" "$found" || return 1

  tr '\0' '\n' < "$work/listing" | awk '{ print $3 }' | sort -u > "$work/wanted" || return 1
  if [[ -s "$work/wanted" ]]; then
    for time in 1 2 3; do
      if have_contents "$2"; then taken=yes; break; fi
      (( time == 3 )) || { sleep 10; fetch_commit "$1" "$2" "$3" || true; }
    done
    [[ "$taken" == yes ]] || return 1
  fi
  mkdir -p "$target"
  while IFS= read -r -d '' meta; do
    path="${meta#*$'\t'}"
    read -r _ _ id _ <<< "${meta%%$'\t'*}"
    mkdir -p "$target/$(dirname "$path")"
    GIT_NO_LAZY_FETCH=1 git -C "$bare" cat-file blob "$id" > "$target/$path" || return 1
  done < "$work/listing"

  found="$(bash "$here/refuse.sh" "$target")" || return 1
  found="$(jq -Ra 'select(. != "")' <<< "$found")" || return 1
  refuse "$1/$2" "$found" || return 1
}

# refuse <owner/name> <names, one JSON string a line>: fails, with $kind and $message set, when there is one.
refuse() {
  [[ -n "$2" ]] || return 0
  local count
  count="$(wc -l <<< "$2")"
  kind=refused-file
  message="$1 holds what must not be published ($count in all): $(head -n 5 <<< "$2" | sed 's/##\[/# #[/g' | paste -sd ' ')"
  return 1
}

jq -r '.repositories[] | select(.action == "publish") | [.owner, .name, .commit] | @tsv' "$work/plan.json" > "$work/to-fetch"
while IFS=$'\t' read -r owner name commit <&3; do
  if take "$owner" "$name" "$commit"; then
    echo "$owner/$name: $(find "$work/source/$name" -type f | wc -l) files fetched at $commit."
  else
    rm -rf "${work:?}/source/$name"
    echo "$owner/$name: $message"
    change_plan '(.live | any(.name == $name)) as $stands
      | (.repositories[] | select(.name == $name and .action == "publish"))
        |= (.action = (if $stands then "keep" else "none" end) | .trouble = {kind: $kind, message: $message})' \
      --arg name "$name" --arg kind "$kind" --arg message "$message"
  fi
done 3< "$work/to-fetch"
set_work
