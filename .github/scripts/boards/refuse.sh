#!/usr/bin/env bash
# Names what must not be published of a folder: refuse.sh <folder>. Prints one path a line, relative to the folder,
# and nothing when all is well. Fails when the folder cannot be read.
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

# A Git LFS stand-in: the file starts with this line, and what it stands for is not in the repository.
lfs='version https://git-lfs.github.com/spec/'
stand_ins="$(grep -rlF -- "$lfs" . | while IFS= read -r file; do
  if [[ "$(head -c "${#lfs}" "$file" | tr -d '\0')" == "$lfs" ]]; then printf '%s\n' "$file"; fi
done)" || { (( $? == 1 )) && stand_ins=; }

printf '%s\n%s\n' "$bad" "$stand_ins" | sed -e '/^$/d' -e 's|^\./||' | sort -u
