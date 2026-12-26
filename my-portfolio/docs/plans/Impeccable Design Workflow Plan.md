# Impeccable Design Workflow Implementation Plan

> **For agentic workers:** implement with the `feature` skill's Step 7. Two tasks, so implement in this session.

**Goal:** Impeccable leads UI design in `my-portfolio`, `apartment-system` and `finance-app`.

**Architecture:** Install once into a throwaway folder, copy into each project, then edit each project's `AGENTS.md` and pipeline skills. No application code changes.

**Spec:** `docs/specs/Impeccable Design Workflow Design Spec.md`

## Global Constraints

- Impeccable `4.13.21`, `--providers=claude --scope=project --no-hooks`.
- Never run `impeccable install` or `update` inside a project.
- `.claude/skills` stays a symlink to `../.agents/skills`.
- No changes to `package.json`, CI or settings files.
- Branch `chore/impeccable-design-step`. Commit, never push. No `--no-verify`.
- No `Co-Authored-By` or other Claude attribution in commits.

## Review Focus

- A project's skills must all still be listed afterwards, not only `impeccable`.
- The copied launcher must keep its executable bit and run from each project.
- The current checkouts of the other two projects must keep their branch and stay clean.
- A husky hook may fail in a fresh worktree with no `node_modules`: run `npm ci` there and commit again.
- Editing a gitignored skill has no git record: show its diff against a copy taken before editing.

## Text used by both tasks

**`AGENTS.md` section**, added before the coding standards:

```markdown
## Design tooling

Impeccable (`.agents/skills/impeccable`) leads UI design.

- **First UI task:** if `PRODUCT.md` is missing at the repo root, run `/impeccable init` before designing. This applies to small changes and UI fixes too.
- **Detector:** before review, run `.agents/skills/impeccable/scripts/impeccable detect <changed UI files>`. For pages reachable without logging in, also run it on the `http://localhost:3000` URL: a `.tsx` scan misses contrast and text-size rules. Exit code 2 means findings.
- **Findings:** fix what the change introduced. Report older findings, don't fix them.
- **Precedence:** project tokens, components and coding standards win over Impeccable's advice.
- **Updating:** never run `npx impeccable install` or `update` inside the project; it replaces the `.claude/skills` symlink. Install into an empty folder and copy the skill and agents across.
```

**`feature` edits:**

- Design pass, replace the four-skill sentence with: "Use the `impeccable` skill to critique the design (critique only, no code), with `emil-design-eng` for motion and `ui-styling` for Tailwind, fitting it to the existing tokens and components." Keep the sentence's existing ending about what it critiques and where the result goes.
- Every other list of the four passes becomes `impeccable`, `emil-design-eng`, `ui-styling`.
- Verification step, inside the UI verification item: "Run the Impeccable detector on the changed UI files (see `AGENTS.md`, Design tooling)."

**`fix` edit**, at the end of the implement step: "For a UI fix, run the Impeccable detector on the changed files (see `AGENTS.md`, Design tooling)."

---

### Task 1: Staged install and `my-portfolio`

**Files:**
- Create: `.agents/skills/impeccable/`, `.claude/agents/impeccable-*.md` (gitignored)
- Modify: `AGENTS.md`, `.agents/skills/feature/SKILL.md` (lines 30, 60, Step 7b), `.agents/skills/fix/SKILL.md` (Step 6)

**Produces:** the staging folder `<scratchpad>/impeccable-stage`, which Task 2 copies from.

- [ ] **Step 1:** In the empty `<scratchpad>/impeccable-stage`, run `git init -q` and `npx -y impeccable@4.13.21 install -y --providers=claude --scope=project --no-hooks`. Expect `Installed impeccable into: .claude (project)`.
- [ ] **Step 2:** Copy `.claude/skills/impeccable` to `.agents/skills/impeccable` with `cp -Rp`, and `.claude/agents/impeccable-*.md` to `.claude/agents/`.
- [ ] **Step 3:** Verify `test -L .claude/skills && test -x .claude/skills/impeccable/scripts/impeccable` exits 0.
- [ ] **Step 4:** Add the `AGENTS.md` section and make the `feature` and `fix` edits.
- [ ] **Step 5:** Run `.agents/skills/impeccable/scripts/impeccable detect app/components`. Expect exit 0 or 2, not 1. Report findings without fixing them.
- [ ] **Step 6:** Commit `AGENTS.md`: `chore(agents): add Impeccable to the design workflow`

### Task 2: `apartment-system`, `finance-app` and cleanup

**Consumes:** the staging folder and the text above.

**Files, per project:**

| Project | In the current checkout (gitignored) | In a worktree (committed) |
|---|---|---|
| `apartment-system` | skill, agents, `feature` (lines 38, 107, Step 7b), `fix` (Step 6) | `AGENTS.md` |
| `finance-app` | skill, agents, `.git/info/exclude` | `AGENTS.md`, `.gitignore`, `feature` (lines 40, 108, Step 7b), `fix` (Step 6) |

- [ ] **Step 1:** In each project, `git fetch`, then `git worktree add -b chore/impeccable-design-step <scratchpad>/wt-<project> origin/staging`.
- [ ] **Step 2:** Copy the skill and agents into each current checkout as in Task 1, and run the same symlink check.
- [ ] **Step 3:** Make the `AGENTS.md` and pipeline edits. In `finance-app`, add `/.agents/skills/impeccable` and `/.claude/agents/impeccable-*.md` to both `.gitignore` and `.git/info/exclude`.
- [ ] **Step 4:** Search each project's guides for `design-taste-frontend` and `ui-ux-pro-max`, skipping `specs/`, `plans/` and `history/`. Update any list of the four passes.
- [ ] **Step 5:** Run the detector on `apps/web` components (`apartment-system`) and `src/components` (`finance-app`). Expect exit 0 or 2. Report findings without fixing them.
- [ ] **Step 6:** Commit in each worktree: `chore(agents): add Impeccable to the design workflow`. Then `git worktree remove` it.
- [ ] **Step 7:** Delete `~/Library/Application Support/Google/Chrome/NativeMessagingHosts/style.impeccable.browser.json` and confirm it is gone.
- [ ] **Step 8:** Confirm both current checkouts are on their original branch with a clean `git status`.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** Impeccable 4.13.21, without hooks, installed in `my-portfolio`, `apartment-system` and `finance-app`. It leads the design step, and its detector runs during verification and UI fixes.
**Decisions made:**
- Install once into an empty folder and copy: the installer replaces the `.claude/skills` symlink with a real folder.
- Chrome registration removed: it is account-wide and unused by these pipelines.
- `/impeccable init` waits for the first UI task in each project.
- The other two projects branch from `origin/staging`: their `main` is far behind.
- `my-portfolio` reviews the spec inline: `/impeccable critique` needs a rendered page.
**Verification:** typecheck ✓ · skills symlink and detector checked in all three · URL scan checked on `my-portfolio` home · UI verified: n/a · Escalations: none
**Notes:**
- `AGENTS.md` rules apply on a branch only once `chore/impeccable-design-step` is merged into it. The `apartment-system` pipeline edits are live now and point at that section.
- Existing finding, not fixed: pulsing dot `.pr-live` on the `my-portfolio` home page.
