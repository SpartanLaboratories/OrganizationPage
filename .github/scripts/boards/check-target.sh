#!/usr/bin/env bash
# Works out the folder of the boards and refuses one that could reach the site, staging or the documents.
# Reads PRODUCTION_REMOTE_DIR, STAGING_REMOTE_DIR and DOCS_REMOTE_DIR, of which only the last may be empty. Leaves the
# output boards_dir.
# Folders are compared as resolved text, and nothing on this machine is consulted.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/common.sh"

production="$(resolve "$PRODUCTION_REMOTE_DIR")"
[[ "$production" != "/" ]] ||
  fail "SPACESHIP_REMOTE_DIR ($PRODUCTION_REMOTE_DIR) resolves to the FTP root; set it to the site's folder."
boards="${production}boards/"

# Each ends with a slash, so a folder whose name only begins alike is another folder.
keep_clear() {
  local other
  other="$(resolve "$2")"
  if [[ "$other" == "$boards"* || "$boards" == "$other"* ]]; then
    fail "$1 ($2) must not be, sit inside, or contain the boards folder ($boards)."
  fi
}
keep_clear SPACESHIP_STAGING_REMOTE_DIR "$STAGING_REMOTE_DIR"
[[ -z "${DOCS_REMOTE_DIR:-}" ]] || keep_clear SPACESHIP_DOCS_REMOTE_DIR "$DOCS_REMOTE_DIR"

echo "The boards folder is $boards"
set_output boards_dir "$boards"
