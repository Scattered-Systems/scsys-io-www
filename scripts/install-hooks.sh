#!/bin/sh
set -eu

current_path=$(git config --get core.hooksPath || true)
case "$current_path" in
  .githooks) exit 0 ;;
  '') ;;
  *)
    printf 'Git already uses hooks in %s. Add the checks from .githooks to that setup.\n' "$current_path" >&2
    exit 1
    ;;
esac

for hook in pre-commit pre-push; do
  if test -x "$(git rev-parse --git-path "hooks/$hook")"; then
    printf 'Git already has a %s hook. Add the checks from .githooks to that hook.\n' "$hook" >&2
    exit 1
  fi
done

git config --local core.hooksPath .githooks
printf 'Installed the project Git hooks.\n'
