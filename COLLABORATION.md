# Momento Growth — Shared GitHub Collaboration Guide

This guide defines the shared Git workflow for both developers working on the **Momento Growth** website project so changes stay synchronized, safe, and free of accidental overwrites.

---

## 1. Repository & Branch Strategy

- **GitHub Repository:** `https://github.com/uniscaledigital/momento-growth.git`
- **Default / Shared Branch:** `main`
- **Local Workspace Folder:** `momento-growth-main`

Both developers collaborate on the shared `main` branch. Every session starts by synchronizing with `origin/main` and ends (when work is ready and explicitly pushed) by validating, syncing, committing, and pushing to `origin/main`.

### Initial Connection (If Local Folder Is Missing `.git`)

If the local folder was downloaded as a ZIP archive and is not yet linked to Git, connect it **without overwriting any local files**:

```powershell
git init -b main
git remote add origin https://github.com/uniscaledigital/momento-growth.git
git fetch origin
git status
```

If local files match or extend `origin/main`, inspect `git diff origin/main` before resetting the index or pulling so no local changes are lost.

---

## 2. Synchronize Before Starting Development

Before editing any files in a new session:

1. **Check local status:**
   ```powershell
   git status
   ```
2. **Fetch latest remote commits:**
   ```powershell
   git fetch origin
   ```
3. **Check whether `origin/main` has new commits:**
   ```powershell
   git log HEAD..origin/main --oneline
   ```
4. **Integrate remote changes safely:**
   - If the working tree is clean:
     ```powershell
     git pull --rebase origin main
     ```
   - If you have uncommitted local modifications, **do not discard or overwrite them**. Either commit your finished work first or carefully stash (`git stash push -m "wip"`) only with explicit intent, pull, and re-apply (`git stash pop`).

---

## 3. Pulling Another Developer's Changes (`PULL`)

When pulling updates pushed by your collaborator:

1. Fetch remote updates:
   ```powershell
   git fetch origin
   ```
2. Inspect the working tree (`git status`) and see what changed remotely (`git log HEAD..origin/main --stat`).
3. Integrate safely while preserving uncommitted local work:
   - Clean working tree: `git pull --rebase origin main`
   - Uncommitted local work: preserve local edits (commit completed work or stash/pop intentionally) and check for overlapping files before integrating.
4. Review which commits and files were updated (`git log -n 5 --stat`).

---

## 4. Validating, Committing & Pushing (`PUSH`)

Never push incomplete, unverified, or secret-containing changes. Follow this sequence before every push:

### Step 1: Inspect Changes
```powershell
git status
git diff
```
Check all modified, added, and deleted files. Ensure no credentials, API keys, `.env` files, `node_modules/`, or build outputs are included.

### Step 2: Synchronize with GitHub First
```powershell
git fetch origin
git pull --rebase origin main
```
If the collaborator pushed commits while you were working, integrate them cleanly before pushing.

### Step 3: Validate the Website
Run the project's typecheck and production build from the repository root:
```powershell
npm run typecheck
npm run build
```
Confirm there are no TypeScript, Vite, or runtime/compilation errors and that the website builds cleanly (`frontend/dist`).

### Step 4: Stage & Commit Intended Files
```powershell
git add <intended-files>
git commit -m "Clear description of the change"
```
Avoid blind `git add -A` without reviewing `git status` first.

### Step 5: Push & Verify
```powershell
git push origin main
git status
git log -n 2 --oneline --decorate
```
Confirm that `git push` succeeded and that `HEAD` matches `origin/main`. A local commit is **not** a completed push until verified on GitHub.

---

## 5. Conflict-Resolution Rules

- **Never** run `git push --force` (or `--force-with-lease`) on the shared `main` branch.
- **Never** run `git reset --hard` over uncommitted work or another developer's commits.
- **Never** delete or blindly overwrite the other developer's changes when resolving a conflict.
- When a merge or rebase conflict occurs:
  1. Run `git status` to identify the exact conflicting files.
  2. Open each conflicting file, inspect both `HEAD` (remote/current) and incoming changes, and combine both developers' work intentionally.
  3. Re-run `npm run typecheck` and `npm run build` after resolving.
  4. Continue the rebase (`git add <resolved-files>` then `git rebase --continue`) or complete the merge commit, then push and verify.
- If both developers plan to edit the same files simultaneously, coordinate early to minimize overlapping edits.

---

## 6. Secret & Environment-File Protection

`.gitignore` is configured to block sensitive and generated files. Always preserve `.gitignore` and verify the following are **never committed**:

- `.env` and `.env.*` (only `.env.example` should be tracked)
- Private keys and certificates (`*.pem`, `*.key`)
- Dependencies (`node_modules/`)
- Build artifacts (`dist/`, `frontend/dist/`, `build/`, `.vite/`, `*.tsbuildinfo`)
- Local runtime data, caches, and logs (`backend/data/`, `.cache/`, `.vercel/`, `logs/`, `*.log`)

If a secret is ever staged by mistake, unstage it immediately (`git reset HEAD <file>`) before committing. If a secret is ever committed and pushed, rotate/revoke the credential immediately.
