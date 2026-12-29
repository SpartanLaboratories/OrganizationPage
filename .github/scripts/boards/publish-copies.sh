#!/usr/bin/env bash
# Uploads or removes every copy the plan names, one after another, removals first. Reads GH_TOKEN, plan.json and what
# upload-folder.mjs reads. Leaves build/boards/results/copy-<name>.json for each copy it came to. What goes wrong
# with one copy is written into its result and does not stop the others.
set -euo pipefail
here="$(dirname "${BASH_SOURCE[0]}")"
source "$here/common.sh"
mkdir -p "$work/results"

while IFS=$'\t' read -r owner name action <&3; do
  # The comparison can be old by now, and what is sent can be read by anyone.
  if [[ "$action" == publish ]] && ! plainly_public "$owner" "$name"; then
    message="GitHub does not show $owner/$name as public any more, so its copy is not sent. The next run decides what becomes of it."
    annotate error "$name: $message"
    jq -n --arg name "$name" --arg message "$message" \
      '{name: $name, result: "withheld", trouble: {kind: "withheld", message: $message}}' > "$work/results/copy-$name.json"
    continue
  fi
  status=0
  COPY="$name" timeout 30m node "$here/upload-folder.mjs" || status=$?
  if (( status == 124 )); then echo "The upload of $name took longer than 30 minutes and was stopped."; fi
  if (( status == 2 )); then
    echo "The FTP server gave no login, so the copies behind $name are not tried."
    break
  fi
done 3< <(jq -r '.repositories | map(select(.action == "publish" or .action == "remove"))
  | sort_by(.action != "remove") | .[] | [.owner, .name, .action] | @tsv' "$work/plan.json")
