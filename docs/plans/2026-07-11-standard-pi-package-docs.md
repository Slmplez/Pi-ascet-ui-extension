# Standard Pi Package Documentation Implementation Plan

> **For Codex:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task.

**Goal:** Make `Pi-ascet-ui-extension` read and ship like a standard Pi agent package extension with npm, GitHub, local install, update, remove, development, and release documentation.

**Architecture:** Only modify the extension repository. Do not modify Pi core. Keep `package.json` pointing `pi.extensions` at `./extensions/index.ts` so test/helper files are not auto-loaded as extensions. Document Pi package installation through `pi install npm:...`, `pi install git:...`, and local checkout flows.

**Tech Stack:** Pi package manifest, npm package metadata, TypeScript extension, PowerShell commands.

---

### Task 1: Standardize `package.json`

**Files:**
- Modify: `C:\Users\ZJR\Documents\OMP\Pi-ascet-ui-extension\package.json`

**Steps:**

1. Keep the existing Pi package entry:

```json
"pi": {
  "extensions": ["./extensions/index.ts"],
  "themes": ["./themes"]
}
```

2. Remove:

```json
"private": true
```

3. Add npm package metadata:

```json
"description": "ASCET COPILOT startup UI extension for Pi.",
"license": "MIT",
"repository": {
  "type": "git",
  "url": "git+https://github.com/Slmplez/Pi-ascet-ui-extension.git"
},
"homepage": "https://github.com/Slmplez/Pi-ascet-ui-extension#readme",
"bugs": {
  "url": "https://github.com/Slmplez/Pi-ascet-ui-extension/issues"
},
"files": [
  "extensions",
  "themes",
  "README.md",
  "LICENSE"
]
```

4. Expand keywords:

```json
"keywords": [
  "pi-package",
  "pi-extension",
  "ascet",
  "tui",
  "ascet-copilot"
]
```

5. Add a reproducible test command:

```json
"scripts": {
  "check": "tsc --noEmit",
  "test": "tsx --test extensions/recentSessions.test.ts"
}
```

6. Add `tsx` as a dev dependency.

7. Run:

```powershell
npm pack --dry-run
```

Expected: the package contains only extension, theme, README, LICENSE, and package metadata files.

---

### Task 2: Rewrite README as Pi package docs

**Files:**
- Modify: `C:\Users\ZJR\Documents\OMP\Pi-ascet-ui-extension\README.md`

**Required Sections:**

1. `# Pi ASCET UI Extension`
2. `## Features`
3. `## Requirements`
4. `## Install`
5. `## Update`
6. `## Remove`
7. `## Commands`
8. `## Development`
9. `## Package Layout`

**Required npm install commands:**

```powershell
pi install npm:pi-ascet-ui-extension
pi install npm:pi-ascet-ui-extension@0.1.0
pi -e npm:pi-ascet-ui-extension
```

**Required GitHub install commands:**

```powershell
pi install git:github.com/Slmplez/Pi-ascet-ui-extension
pi install git:github.com/Slmplez/Pi-ascet-ui-extension@v0.1.0
```

**Required local install commands:**

```powershell
git clone https://github.com/Slmplez/Pi-ascet-ui-extension.git
cd Pi-ascet-ui-extension
npm install
pi install .
pi -e .
```

**Required Pi source checkout verification command:**

```powershell
.\pi-test.ps1 --extension C:\path\to\Pi-ascet-ui-extension
```

---

### Task 3: Add update and remove docs

**Files:**
- Modify: `README.md`

**Add:**

```powershell
pi update --extension npm:pi-ascet-ui-extension
pi update --all
pi remove npm:pi-ascet-ui-extension
```

Also note that GitHub installs should use the matching GitHub package id.

---

### Task 4: Keep command docs

**Files:**
- Modify: `README.md`

**Add:**

```text
/vm-header-on
/vm-header-off
```

Use concise descriptions:

```md
- `/vm-header-on`: enable the ASCET COPILOT startup header.
- `/vm-header-off`: restore Pi's built-in startup header.
```

---

### Task 5: Add development docs

**Files:**
- Modify: `README.md`

**Add:**

```powershell
npm install
npm run check
npm test
```

Pi load verification:

```powershell
.\pi-test.ps1 --extension C:\Users\ZJR\Documents\OMP\Pi-ascet-ui-extension --list-models
```

Package preview:

```powershell
npm pack --dry-run
```

---

### Task 6: Pre-release verification

**Run:**

```powershell
npm run check
npm test
npm pack --dry-run
.\pi-test.ps1 --extension C:\Users\ZJR\Documents\OMP\Pi-ascet-ui-extension --list-models
```

Expected:
- TypeScript check exits 0.
- Test output shows 3 tests passing.
- Package preview excludes local task files and temporary files.
- Pi loads the package without errors.

---

### Task 7: Commit and push

**Run:**

```powershell
git status --short
git add package.json README.md docs/plans/2026-07-11-standard-pi-package-docs.md
git commit -m "Document standard Pi package installation"
git -c http.sslBackend=schannel push origin main
```

Expected:

```text
main -> main
```

---

### Task 8: Optional npm publish

Only after confirming that the npm package name is available.

**Run:**

```powershell
npm login
npm publish
```

If the unscoped package name is occupied, rename to a scoped package:

```json
"name": "@slmplez/pi-ascet-ui-extension"
```

Then README commands must change to:

```powershell
pi install npm:@slmplez/pi-ascet-ui-extension
pi -e npm:@slmplez/pi-ascet-ui-extension
```

---

## References

- Pi Packages: https://pi.dev/docs/latest/packages
- Pi Extensions: https://pi.dev/docs/latest/extensions
