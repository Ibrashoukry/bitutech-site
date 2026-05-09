#!/bin/bash
# Netlify build-ignore script.
# Exit code 0 = skip the build, exit code 1 = proceed.
# Goal: skip auto-saves from TinaCMS so editor "Save" clicks don't burn build minutes.
# Trigger a manual deploy from the Netlify UI when you're ready to publish a batch.

# 1. Only build the production branch.
if [ "$BRANCH" != "main" ]; then
  echo "🛑 Not on main ($BRANCH). Skipping build."
  exit 0
fi

# 2. Skip TinaCMS auto-save commits. Match is case-insensitive.
#    NOTE: matching "Update" is broad — any dev commit whose message contains
#    "Update" will also be skipped. Push with a different verb (e.g. "Add", "Fix",
#    "Refactor") when you want a deploy to fire from a code change.
shopt -s nocasematch
COMMIT_MSG=$(git log -1 --pretty=%B)

if [[ "$COMMIT_MSG" == *"tinacms"* ]] || [[ "$COMMIT_MSG" == *"Update"* ]]; then
  echo "🛑 TinaCMS save detected. Skipping build to save credits."
  echo "   Commit: $COMMIT_MSG"
  exit 0
fi

echo "✅ Code change detected. Build allowed to proceed."
exit 1
