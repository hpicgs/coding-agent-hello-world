#!/usr/bin/env bash
# Propagates the "key rules" blurb from AGENTS.md into all tool-specific rule files.
# Run this after editing AGENTS.md.
#
# This script overwrites only the boilerplate section; tool-specific headers are preserved.
# For a full rewrite, edit each file's header separately.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
AGENTS="$REPO_ROOT/AGENTS.md"

if [[ ! -f "$AGENTS" ]]; then
  echo "Error: AGENTS.md not found at $REPO_ROOT" >&2
  exit 1
fi

BLURB=$(cat <<'EOF'
This repository is a didactic showcase of LLM-assisted development. Read AGENTS.md for the full project context, conventions, and constraints before suggesting changes.

Key rules:
- No build step, no npm, no bundler. three.js comes from a CDN import map.
- ES Modules only. No CommonJS, no global THREE variable.
- Application code lives in src/. Do not scatter files outside that directory.
- Comments only when the WHY is non-obvious.
EOF
)

targets=(
  ".github/copilot-instructions.md"
  ".cursorrules"
  ".windsurfrules"
  ".cursor/rules/project.md"
)

for target in "${targets[@]}"; do
  path="$REPO_ROOT/$target"
  if [[ ! -f "$path" ]]; then
    echo "Skipping $target (file not found)"
    continue
  fi
  # Replace everything after the last comment-header line with the new blurb.
  # Header lines start with '#' or '<!--'; we keep them, replace the rest.
  header=$(grep -E '^(#|<!--)' "$path" || true)
  {
    echo "$header"
    echo ""
    echo "$BLURB"
  } > "$path"
  echo "Updated $target"
done

echo "Done. Review diffs with: git diff"
