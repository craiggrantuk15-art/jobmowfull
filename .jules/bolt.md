## 2024-05-18 - Avoid committing accidentally generated lockfiles
**Learning:** When installing packages during the build/test phase, an unintended lockfile (e.g. `pnpm-lock.yaml`) might be generated if it was not previously tracked in the repository, bloating the PR.
**Action:** Always check `git status` after verifying changes, and remove any unintended generated files (like `pnpm-lock.yaml`) before submitting.
