#!/usr/bin/env bash
# What the scripts of the boards publish share. Sourced, not started. It makes the folder build/boards, sets the
# locale and how git and curl reach GitHub, with the run's own token when GH_TOKEN is set, and has the runner hide the
# token's encoded form in the log. The rest are functions.

export LC_ALL=C
work=build/boards
mkdir -p "$work"

# git answers for itself alone: no settings of the machine, no question, and a stalled transfer is a failure.
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_TERMINAL_PROMPT=0
unset "${!GIT_CONFIG_KEY_@}" "${!GIT_CONFIG_VALUE_@}"
export GIT_CONFIG_COUNT=2
export GIT_CONFIG_KEY_0=http.lowSpeedLimit GIT_CONFIG_VALUE_0=1000
export GIT_CONFIG_KEY_1=http.lowSpeedTime GIT_CONFIG_VALUE_1=60
github_basic=
if [[ -n "${GH_TOKEN:-}" ]]; then
  # The header actions/checkout sends, for github.com alone. It stands in no file and in no argument.
  github_basic="$(printf 'x-access-token:%s' "$GH_TOKEN" | base64 -w0)"
  echo "::add-mask::$github_basic"
  export GIT_CONFIG_COUNT=3
  export GIT_CONFIG_KEY_2=http.https://github.com/.extraheader GIT_CONFIG_VALUE_2="AUTHORIZATION: basic $github_basic"
fi

# Text from outside as a JSON string: one line of ASCII, in which the runner reads no command.
shown() { jq -na --arg text "$1" '$text | gsub("##\\["; "# #[")'; }

# One annotation of the run: annotate <error|notice|warning> <message>. The runner reads "##[" as a command wherever it
# stands in a line. A line break would end the message and could begin a command of its own, so it is sent as %0A or
# %0D, which the runner turns back, and a percent sign as %25, so that the message's own text is not read as either.
annotate() {
  local message="$2"
  message="${message//'##['/'# #['}"
  message="${message//'%'/'%25'}"
  message="${message//$'\r'/'%0D'}"
  message="${message//$'\n'/'%0A'}"
  printf '::%s::%s\n' "$1" "$message"
}

# Ends the run before anything is changed.
fail() {
  annotate error "$1"
  exit 1
}

set_output() { printf '%s=%s\n' "$1" "$2" >> "${GITHUB_OUTPUT:-/dev/null}"; }

# Sets the output work: whether the plan leaves something to send or to delete, true or false.
set_work() {
  local left
  left="$(jq '.indexStale or any(.repositories[]; .action == "publish" or .action == "remove")' "$work/plan.json")" || return 1
  set_output work "$left"
}

# Changes the plan in place: change_plan <jq filter> [<jq option> ...].
change_plan() {
  local filter="$1"
  shift
  jq "$@" "$filter" "$work/plan.json" > "$work/plan.json.new"
  mv "$work/plan.json.new" "$work/plan.json"
}

# A folder as text: "." and ".." are applied, a ".." at the root stays there, and repeated slashes collapse. The
# result starts and ends with a slash. The same function as in deploy-spaceship.yml.
resolve() {
  local rest="$1/" segment resolved=""
  while [[ -n "$rest" ]]; do
    segment="${rest%%/*}"
    rest="${rest#*/}"
    case "$segment" in
      '' | .) ;;
      ..) resolved="${resolved%/*}" ;;
      *) resolved="$resolved/$segment" ;;
    esac
  done
  printf '%s/' "$resolved"
}

# A name becomes part of a folder that a removal deletes, so what is not plainly a name is refused.
valid_owner() { [[ "$1" =~ ^[A-Za-z0-9-]+$ ]]; }
valid_name() {
  [[ "$1" =~ ^[A-Za-z0-9._-]+$ ]] || return 1
  case "$1" in . | .. | _site | index.html | record.json | record.json.new) return 1 ;; esac
}

# An address of a page on the site that no cache has an answer for: site_address <path below /boards/>.
site_address() { printf '%s/boards/%s?%s' "${SITE_URL%"${SITE_URL##*[!/]}"}" "$1" "$$-$(date +%s%N)-$RANDOM"; }

# Asks the site for one file below /boards/ and prints the status, 000 without a whole answer: site_get <path> <file>.
# Up to four attempts of 30 seconds each. curl waits between them, and repeats only what may pass, such as a timeout or
# a 503.
site_get() {
  local status
  status="$(curl -sS --max-time 30 --retry 3 -o "$2" -w '%{http_code}' "$(site_address "$1")")" || status=000
  printf '%s' "$status"
}

# One question to GitHub without following a redirect. Leaves the status in $answer_status, 000 without an answer,
# and the answer in $work/answer.body and $work/answer.head. One attempt of 30 seconds; the caller asks again.
github_get() {
  local header=
  [[ -z "${GH_TOKEN:-}" ]] || header="Authorization: Bearer $GH_TOKEN"
  [[ "$1" != https://github.com/* || -z "$github_basic" ]] || header="Authorization: basic $github_basic"
  : > "$work/answer.body"
  : > "$work/answer.head"
  answer_status="$(curl -sS --max-time 30 -o "$work/answer.body" -D "$work/answer.head" -w '%{http_code}' \
    -H @- "$1" <<< "$header")" || answer_status=000
}

answer_header() { sed -n "s/^$1: *//Ip" "$work/answer.head" | tr -d '\r' | tail -n 1; }

# What the last answer of the API says of a repository: public, private, or nothing usable.
api_shows() {
  [[ "$answer_status" == 200 ]] || return 0
  jq -r 'if .private == true then "private"
    elif .private == false and (.visibility // "public") == "public" and (.disabled // false) == false
      and (.full_name | type) == "string" and (.default_branch | type) == "string" then "public"
    else empty end' "$work/answer.body" 2> /dev/null || true
}

api_blocked() {
  [[ "$answer_status" == 451 ]] && return 0
  [[ "$answer_status" == 403 ]] && jq -e '.message == "Repository access blocked"' "$work/answer.body" > /dev/null 2>&1
}

# What git's door answers, for a repository the API has refused.
git_status() {
  github_get "https://github.com/$1/$2.git/info/refs?service=git-upload-pack"
}

# Asks GitHub about one repository at both doors: ask_github <owner> <name>. Leaves:
#   state         public, private-or-gone, moved, blocked or unanswered
#   certain       yes when the API itself said "private", which needs no second question
#   branch, head  of a public repository; head is empty when it has no commit
#   place         where a moved repository now is
#   retry_after   the wait an unusable answer asked for, as its header has it, mostly in seconds
#   limited       yes when an unusable answer says that the hourly limit is used up
# Each question is one attempt: 30 seconds for curl, 300 for git.
ask_github() {
  local full
  state=unanswered certain=no branch= head= place= retry_after= limited=no
  github_get "https://api.github.com/repos/$1/$2"
  full="$(jq -r '.full_name // empty' "$work/answer.body" 2> /dev/null || true)"
  if [[ "$answer_status" == 200 && "$(api_shows)" == public && "${full,,}" == "${1,,}/${2,,}" ]]; then
    branch="$(jq -r '.default_branch' "$work/answer.body")"
    local refs
    if refs="$(timeout 300 git ls-remote "https://github.com/$1/$2.git" HEAD)"; then
      head="$(awk '$2 == "HEAD" { print $1 }' <<< "$refs")"
      state=public
    fi
    return 0
  fi
  if [[ "$answer_status" == 301 ]]; then
    local location
    location="$(answer_header location)"
    [[ "$location" == https://api.github.com/* ]] || return 0
    github_get "$location"
    full="$(jq -r '.full_name // empty' "$work/answer.body" 2> /dev/null || true)"
  fi
  case "$(api_shows)" in
    public) state=moved place="$full"; return 0 ;;
    private) state=private-or-gone certain=yes; return 0 ;;
  esac
  retry_after="$(answer_header retry-after)"
  [[ "$(answer_header x-ratelimit-remaining)" != 0 ]] || limited=yes
  if [[ "$answer_status" == 404 ]]; then
    git_status "$1" "$2"
    case "$answer_status" in 401 | 403 | 404) state=private-or-gone ;; esac
  elif api_blocked; then
    git_status "$1" "$2"
    case "$answer_status" in 403 | 451) state=blocked ;; esac
  fi
}

# Whether the API shows the repository, under this very name, as one that anyone can read.
plainly_public() {
  github_get "https://api.github.com/repos/$1/$2"
  [[ "$(api_shows)" == public ]] || return 1
  local full
  full="$(jq -r '.full_name' "$work/answer.body")"
  [[ "${full,,}" == "${1,,}/${2,,}" ]]
}

# Fetches one commit with its folders, without the files' contents, into $work/git/<name>: fetch_commit <owner>
# <name> <commit>. The folder is new each time, because a failed fetch can leave objects a later one accepts. One
# attempt, which is stopped after 300 seconds.
fetch_commit() {
  local bare="$work/git/$2"
  rm -rf "$bare"
  mkdir -p "$bare"
  git init --quiet --bare "$bare" &&
    git -C "$bare" remote add origin "https://github.com/$1/$2.git" &&
    timeout 300 git -C "$bare" -c fetch.fsckObjects=true fetch --quiet --depth=1 --filter=blob:none --no-tags origin "$3"
}
