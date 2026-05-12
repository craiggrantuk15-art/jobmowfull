## 2025-03-08 - Unintended Lock File Generation in Targeted Fixes
**Vulnerability:** A non-security vulnerability but a critical process error: generating and committing `pnpm-lock.yaml` unintentionally during a 50-line security fix scope.
**Learning:** `pnpm install` will generate a lock file if one does not exist, and bulk staging (`git add .` or equivalent) will include it, polluting the PR and violating constraints about small changes.
**Prevention:** If running `pnpm install` for validation in a repository that does not track its lock file, manually discard the lock file (`git restore --staged pnpm-lock.yaml && rm pnpm-lock.yaml`) before committing to keep the PR focused exclusively on the security fix.
