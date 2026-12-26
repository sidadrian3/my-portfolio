# Impeccable Design Workflow Design Spec

**Status:** approved

## Intent

Install [Impeccable](https://impeccable.style) and make it the lead design tool in the agent pipelines of `my-portfolio`, `apartment-system` and `finance-app`. This one spec covers all three.

## Goals

- UI designs are critiqued by Impeccable before planning.
- Changed UI is checked by its detector before review.
- The same rules in all three projects.

## Non-goals

- No hooks.
- No changes to application code, `package.json` or CI.
- No `PRODUCT.md` or `DESIGN.md` written during setup.
- No push and no pull request.

## Approaches

| Approach | Trade-off | Result |
|---|---|---|
| Impeccable leads, replacing two overlapping design skills | Fewer conflicting opinions, fewer tokens | **Chosen** |
| Add it as a fifth critique pass | Loses nothing, slower, advice may conflict | Rejected |
| Replace all four design skills | Simplest, loses motion and Tailwind guidance | Rejected |

## Design

### Install

The installer replaces the `.claude/skills` symlink with a real folder, which hides every other skill. So it never runs inside a project:

1. Run `npx -y impeccable@4.13.21 install -y --providers=claude --scope=project --no-hooks` once, in an empty throwaway folder.
2. In each project, copy the skill to `.agents/skills/impeccable` and the agents to `.claude/agents/impeccable-*.md`.
3. After the last copy, remove Chrome's `style.impeccable.browser.json` registration.

`npx impeccable update` run inside a project would break the symlink again. `AGENTS.md` says so and gives the safe route (repeat steps 1–3).

### Pipeline changes

| Where | Change |
|---|---|
| `AGENTS.md` | New "Design tooling" section: the rules below that are not tied to one step |
| `feature`, design pass (Step 3.5) | The `impeccable` skill critiques the design (critique only, no code). It replaces `design-taste-frontend` and `ui-ux-pro-max`. `emil-design-eng` stays for motion, `ui-styling` for Tailwind |
| `feature`, other mentions of the four passes | Updated to match |
| `feature`, verification (Step 7b) | Run the detector on changed UI files |
| `fix`, implement step | Same detector check for UI bug fixes |

`refactor` is unchanged: it preserves the look. In `apartment-system` and `finance-app`, the Claude Design hand-off stays as it is.

### Rules (`AGENTS.md`)

- **First UI task:** if `PRODUCT.md` is missing at the repo root, run `/impeccable init` before designing. This covers small changes and fixes, which skip the design pass.
- **Detector:** `.agents/skills/impeccable/scripts/impeccable detect <changed UI files>`. For pages reachable without logging in, also scan the `localhost:3000` URL: scanning `.tsx` files alone misses contrast and text-size rules.
- **Findings:** fix what the change introduced. Report older findings, don't fix them.
- **Precedence:** project tokens, components and coding standards win over Impeccable's advice.
- **Updating:** never run `npx impeccable install` or `update` inside the project.

## Per project

| Project | Branch from | Committed | Local only (gitignored) |
|---|---|---|---|
| `my-portfolio` | `main` | `AGENTS.md`, spec, plan | skill, agents, pipeline edits |
| `apartment-system` | `origin/staging` | `AGENTS.md` | skill, agents, pipeline edits |
| `finance-app` | `origin/staging` | `AGENTS.md`, pipeline edits, `.gitignore` | skill, agents |

Each branch is `chore/impeccable-design-step`. The other two projects are edited in temporary worktrees, so their current checkouts stay put. Guides there that list the four design passes are updated; past specs, plans and history logs are not.

In `finance-app`, committed pipeline changes take effect only once the branch is merged into what you work from. Until then, the installed files are also listed in `.git/info/exclude` so they don't show as untracked.

## Verification

- In each project, `.claude/skills` is still a symlink and lists `impeccable` with the other skills.
- The detector runs on one UI folder in each project.
- No hook entries were added to any settings file.
- The Chrome registration is gone.

## Assumptions

- Impeccable is pinned at 4.13.21.
- `.claude/agents` is read by Claude Code only; no other agent tool needs it.
