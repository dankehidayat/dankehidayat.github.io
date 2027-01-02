#!/usr/bin/env bash
# Vercel ignoreCommand: exit 0 skips the build, exit 1 builds.
set -uo pipefail

# Archive branches are snapshots only; never spend a build on them.
if [[ "${VERCEL_GIT_COMMIT_REF:-}" == archive/* ]]; then
  echo "Skip: archive branch (${VERCEL_GIT_COMMIT_REF})."
  exit 0
fi

# Without a previous commit we cannot prove the change is docs-only.
if [[ -z "${VERCEL_GIT_PREVIOUS_SHA:-}" || -z "${VERCEL_GIT_COMMIT_SHA:-}" ]]; then
  echo "Build: no previous commit to compare."
  exit 1
fi

if git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" "$VERCEL_GIT_COMMIT_SHA" -- . \
  ':(exclude)docs/**' \
  ':(exclude)*.md' \
  ':(exclude).github/**' \
  ':(exclude).impeccable/**'; then
  echo "Skip: docs-only change."
  exit 0
fi

echo "Build: source changed."
exit 1
