#!/usr/bin/env bash
# Names what must not be published of a folder: refuse.sh <folder>. Prints one path a line, relative to the folder,
# and nothing when all is well. Fails when the folder or a file in it cannot be read.
set -euo pipefail
cd "$1"

# What the server would execute or interpret, and symbolic links: the list of publish-docs.yml.
# '*.pl' and '*.pl.*' are separate so that names such as x.plan.md are not refused.
bad="$(find . \( \
    -iname '.htaccess' -o -iname '.htpasswd' -o -iname '.user.ini' -o -iname 'php.ini' \
    -o -iname '*.php*' -o -iname '*.pht*' -o -iname '*.phar*' \
    -o -iname '*.cgi*' -o -iname '*.fcgi*' -o -iname '*.pl' -o -iname '*.pl.*' -o -iname '*.plx*' \
    -o -iname '*.ppl*' -o -iname '*.perl*' \
    -o -iname '*.shtm*' -o -type l \) -print)"

# A Git LFS stand-in: the file starts with this line, and what it stands for is not in the repository. grep ends
# with 1 when no file holds the line, and above 1 when it could not look.
lfs='version https://git-lfs.github.com/spec/'
stand_ins="$(grep -rlF -- "$lfs" . | while IFS= read -r file; do
  start="$(head -c "${#lfs}" "$file" | tr -d '\0')" || exit 2
  if [[ "$start" == "$lfs" ]]; then printf '%s\n' "$file"; fi
done)" || (( $? == 1 ))

printf '%s\n%s\n' "$bad" "$stand_ins" | sed -e '/^$/d' -e 's|^\./||' | sort -u
