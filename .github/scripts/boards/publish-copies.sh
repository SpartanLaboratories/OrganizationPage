#!/usr/bin/env bash
# Removes and uploads the copies as planned, one after another: publish-copies.sh <minutes>. No copy is started once
# that many minutes have passed, and each one may take 30. Reads build/boards/plan.json, GH_TOKEN and what
# upload-folder.mjs reads. Leaves in build/boards/results/ the result of each copy that is not started or that is
# stopped; the uploader leaves the others'. It passes also when a copy fails: report.sh fails the run over the results.
set -euo pipefail
here="$(dirname "${BASH_SOURCE[0]}")"
source "$here/common.sh"
mkdir -p "$work/results"
minutes="$1"

# settle <name> <result> <kind of trouble> <message>
settle() {
  annotate error "$1: $4"
  jq -n --arg name "$1" --arg result "$2" --arg kind "$3" --arg message "$4" \
    '{name: $name, result: $result, trouble: {kind: $kind, message: $message}}' > "$work/results/copy-$1.json"
}

jq -r '.repositories | map(select(.action == "publish" or .action == "remove"))
  | sort_by(.action != "remove") | .[] | [.owner, .name, .action] | @tsv' "$work/plan.json" > "$work/to-upload"
login=yes
while IFS=$'\t' read -r owner name action <&3; do
  why=
  if [[ "$login" == no ]]; then
    why="It was not started, because the FTP server gave no login. The next run takes it up."
  elif (( SECONDS >= minutes * 60 )); then
    why="It was not started, because no copy is started after $minutes minutes. The next run takes it up."
  elif [[ "$action" == publish ]] && ! plainly_public "$owner" "$name"; then
    # The comparison can be old by now, and what is sent can be read by anyone.
    why="GitHub does not show $owner/$name as public any more, so its copy is not sent. The next run decides what becomes of it."
  fi
  if [[ -n "$why" ]]; then
    settle "$name" withheld withheld "$why"
    continue
  fi
  status=0
  COPY="$name" timeout 30m node "$here/upload-folder.mjs" || status=$?
  case "$status" in
    2) login=no ;;
    124) settle "$name" failed upload "It was stopped after 30 minutes. The next run tries it again." ;;
  esac
done 3< "$work/to-upload"
