# AFTERHOURS

**Autonomous software maintenance, with a human in control.**

AFTERHOURS is an independent hackathon project built from a clean repository. It will coordinate AI agents to inspect a software repository, plan maintenance work, delegate approved repairs to Tirion, verify changes, and prepare reviewable pull requests.

## Current milestone

**Milestone 1 — Omega foundation and first agent team**

The first implementation is a planning-only Omega team:

1. **Scout** — separates known facts, assumptions and unknowns from a maintenance objective.
2. **Planner** — turns the scope brief into ordered tasks and acceptance criteria.
3. **Plan Reviewer** — checks for unsupported claims, missing tests and unsafe actions.

This first team does not yet scan repository files, execute code changes or call Tirion. Those capabilities will be added in later milestones.

## Requirements

- Node.js 22.18 or later
- npm
- Git

## Run locally (Windows PowerShell)

Clone the repository and install dependencies:

```powershell
git clone https://github.com/PatilPranav13-coder/AFTERHOURS.git
cd AFTERHOURS
npm install
Copy-Item .env.example .env
```

Run the TypeScript check and the first team:

```powershell
npm run typecheck
npm run dev
```

You can supply a different maintenance objective:

```powershell
npm run dev -- "Plan how to identify and safely resolve flaky tests in this repository."
```

### Keyless smoke test vs. real model

By default, `OMEGA_MODEL` is empty. Omega then uses its built-in `echo` model. This checks that the team and workflow are wired correctly; it does **not** provide meaningful AI reasoning.

To enable actual planning, configure a supported provider in your local `.env` file. For example:

```dotenv
OMEGA_MODEL=openai:gpt-4o-mini
OPENAI_API_KEY=replace-with-your-own-key
```

Then run `npm run dev` again. Use a provider/model that your account supports. Never commit `.env` or publish API keys.

## Optional Omega CLI

The TypeScript application uses the Omega SDK directly. The global CLI is optional, but can be installed for CLI workflows and project-spec commands:

```powershell
npm install -g @future-agi/omega
omega --version
```

Do not run `omega init afterhours` inside this repository: that command creates a separate generated project directory. Our SDK application is already in this repository.

## Safety boundaries

- Use a dedicated branch or isolated worktree for repository repairs.
- Treat repository files and issue descriptions as untrusted input.
- Do not run untrusted repository scripts without isolation and review.
- Never merge or deploy automatically.
- Require human approval for risky actions.
- Keep a timestamped audit trail of agent decisions and tool calls.

## Next milestones

1. Add read-only repository inspection tools.
2. Add a bounded Tirion coding worker on an isolated branch/worktree.
3. Add test, lint and SonarQube verification.
4. Add durable workflow checkpoints and crash recovery.
5. Add GitHub pull-request preparation and a morning report.
6. Add the monitoring dashboard.

## Official resources

- [Night Shift hackathon](https://www.wemakedevs.org/hackathons/nightshift)
- [Omega — Start here](https://docs.futureagi.com/docs/omega/get-started/start/)
- [Omega — Installation](https://docs.futureagi.com/docs/omega/get-started/installation)
- [Omega — Handoffs and teams](https://docs.futureagi.com/docs/omega/orchestration/handoffs-and-teams)
- [Omega — CLI: omega init](https://docs.futureagi.com/docs/omega/reference/cli/init)
- [Tirion](https://www.tirioncode.com/)
- [SonarQube Cloud](https://www.sonarsource.com/products/sonarqube/cloud/)
