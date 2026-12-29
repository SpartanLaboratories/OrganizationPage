#!/usr/bin/env bash
# Counts the prepared copies and holds them to the size limit. Reads MAX_MB (may be empty), build/boards/plan.json,
# pages.json and the folders in build/boards/copies/. Leaves the counts in the plan and the output work. Past the
# limit, or without one, no copy is sent and the run fails. Removals go ahead, and so does an index that is live already.
set -euo pipefail
here="$(dirname "${BASH_SOURCE[0]}")"
source "$here/common.sh"

max_mb="${MAX_MB:-}"
[[ -z "$max_mb" || "$max_mb" =~ ^[0-9]{1,9}$ ]] ||
  fail "SPACESHIP_BOARDS_MAX_MB must be a whole number of megabytes, and it is $(shown "$max_mb")."
jq -e '(.copies | type) == "array"' "$work/pages.json" > /dev/null 2>&1 ||
  fail "The report of the page maker, $work/pages.json, is missing or cannot be read."

jq -r '.repositories[] | select(.action == "publish") | .name' "$work/plan.json" > "$work/to-count"
while IFS= read -r name <&3; do
  folder="$work/copies/$name"
  # What is sent is what was checked, so the finished folder is checked once more.
  found="$(bash "$here/refuse.sh" "$folder")" || fail "The prepared copy of $name cannot be read."
  [[ -z "$found" ]] || fail "The prepared copy of $name holds what must not be published: $(shown "$(head -n 1 <<< "$found")")."
  jq -e --arg name "$name" 'any(.copies[]; .name == $name)' "$work/pages.json" > /dev/null ||
    fail "The report of the page maker says nothing about $name."
  counts="$(find "$folder" -type f -printf '%s\n' | awk '{ sum += $1 } END { printf "%d %d\n", NR, sum }')"
  read -r files bytes <<< "$counts"
  change_plan '($report[0].copies[] | select(.name == $name).unconverted) as $unconverted
    | (.repositories[] | select(.name == $name and .action == "publish"))
      |= (.files = $files | .bytes = $bytes | .unconverted = $unconverted)' \
    --slurpfile report "$work/pages.json" --arg name "$name" --argjson files "$files" --argjson bytes "$bytes"
done 3< "$work/to-count"

# The copies to be sent as prepared, and the others that stay as the index's record counts them.
total="$(jq '[.repositories[] | select(.action == "publish")] as $sent
  | [.repositories[] | select(.action == "publish" or .action == "remove") | .name] as $changing
  | ([$sent[].bytes] | add // 0) + ([.live[] | select(.name as $n | all($changing[]; . != $n)) | .bytes] | add // 0)' \
  "$work/plan.json")"
megabytes() { awk -v bytes="$1" 'BEGIN { printf "%.1f", bytes / 1000000 }'; }
echo "The copies come to $(megabytes "$total") MB; the limit is ${max_mb:-not set}."

to_send="$(jq 'any(.repositories[]; .action == "publish")' "$work/plan.json")"
message=
if [[ -z "$max_mb" ]]; then
  message="The copies would come to $(megabytes "$total") MB, and the repository variable SPACESHIP_BOARDS_MAX_MB is not set, so no copy is sent."
elif (( total > 10#$max_mb * 1000000 )); then
  message="The copies would come to $(megabytes "$total") MB, and SPACESHIP_BOARDS_MAX_MB allows $((10#$max_mb)) MB, so no copy is sent."
fi
if [[ -n "$message" && "$to_send" != false ]]; then
  change_plan '[.live[].name] as $standing
    | .troubles += [{kind: "limit", message: $message}]
    | .indexStale = (.indexStale and .index != null)
    | (.repositories[] | select(.action == "publish")) |= (.name as $name
        | .action = (if any($standing[]; . == $name) then "keep" else "none" end))' \
    --arg message "$message"
fi
set_work
