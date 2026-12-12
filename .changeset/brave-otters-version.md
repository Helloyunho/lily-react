---
'lily-react': patch
---

Read the CLI `--version` from `package.json` instead of a hardcoded string, so it stays in sync with changeset releases (0.1.0 still printed `0.0.1-pre1`).
