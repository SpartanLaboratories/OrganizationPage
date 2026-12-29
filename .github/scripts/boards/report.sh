#!/usr/bin/env bash
# Writes the run's summary and turns recorded troubles into the run's failure. Reads build/boards/plan.json and
# results/, JOB_STATUS, and INDEX, the outcome of the index's upload, which is unset when nothing was to be uploaded.
# Fails when anything was amiss, with one error line that names it.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/common.sh"
summary="${GITHUB_STEP_SUMMARY:-/dev/null}"

earlier=
[[ "${JOB_STATUS:-success}" == success ]] || earlier="An earlier step failed (the job is at ${JOB_STATUS})."
if [[ ! -f "$work/plan.json" ]]; then
  message="${earlier:+$earlier }There is no plan, so nothing is known about the copies."
  printf '# Boards\n\n%s\n' "$message" >> "$summary"
  fail "$message"
fi

shopt -s nullglob
results=("$work"/results/copy-*.json)
if (( ${#results[@]} > 0 )); then jq -s . "${results[@]}"; else echo '[]'; fi > "$work/results.json"

# One object: the summary's text, and what was amiss, a sentence each.
jq --slurpfile results "$work/results.json" --arg earlier "$earlier" --arg index "${INDEX-unset}" '
  # Text from outside in a table: one line, no cell or tag of its own, and nothing the runner obeys.
  def cell: tostring | gsub("[\r\n]+"; " ") | gsub("##\\["; "# #[") | gsub("<"; "&lt;") | gsub("\\|"; "&#124;");
  def megabytes: if . == null then "" else "\((. / 100000 | round) / 10) MB" end;
  ($results[0] | map({key: .name, value: .}) | from_entries) as $became
  | [.repositories[]
      | . as $copy
      | (if .action == "publish" or .action == "remove" then $became[.name] else null end) as $result
      | (.action == "publish" or .action == "remove") as $planned
      | {copy: $copy, result: (if $planned then $result.result // "no result" else "" end),
          troubles: ([.trouble.message, $result.trouble.message | select(. != null)]
            + if $planned and $result == null then ["It was not finished: its upload left no result."]
              elif ($result.result == "failed" or $result.result == "withheld") and $result.trouble == null then ["Its upload is \($result.result)."]
              else [] end)}] as $rows
  | ([$earlier | select(. != "")] + [.troubles[].message]
      + [if $index != "unset" and $index != "success" then "The index was not sent as planned (\($index))." else empty end]) as $run
  | {
      amiss: ($run + [$rows[] | select(.troubles != []) | "\(.copy.name): \(.troubles | join(" "))"]),
      text: ((["# Boards", ""]
        + [$run[] | "- **\(cell)**"]
        + [.notice | select(. != null) | cell]
        + if $rows == [] then [] else ["",
            "| Repository | GitHub shows | Action | Result | Commit | Files | Size | Trouble |",
            "|---|---|---|---|---|---:|---:|---|"]
          + [$rows[] | [
              "\(.copy.owner)/\(.copy.name)", .copy.state // "not asked", .copy.action, .result, (.copy.commit // "")[:10],
              .copy.files // "", (.copy.bytes | megabytes), (.troubles | join(" "))] | map(cell) | "| \(join(" | ")) |"] end
        + ([$rows[].copy | . as $copy | .unconverted[] | "- \($copy.name): \(cell)"]
          | if . == [] then [] else ["", "Published as their source, because they could not be converted:", ""] + . end)
        + [""]) | join("\n"))
    }' "$work/plan.json" > "$work/report.json"
jq -r '.text' "$work/report.json" >> "$summary"
jq -e '.amiss == []' "$work/report.json" > /dev/null || fail "$(jq -r '.amiss | join(" ") | gsub("[\r\n]+"; " ")' "$work/report.json")"
