@AGENTS.md

## Claude-specific notes

- Use the `TodoWrite` tool to track multi-step tasks.
- Prefer `Read` / `Edit` / `Write` tools over shell `cat`/`sed`/`echo`.
- When touching `src/`, verify the result visually if a browser is available; otherwise state that UI testing was skipped.
- The `scripts/sync-llm-rules.sh` script propagates changes from `AGENTS.md` to all tool-specific rule files. Run it after editing `AGENTS.md`.
