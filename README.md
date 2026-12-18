# AFTERHOURS

**Autonomous software maintenance, with a human in control.**

AFTERHOURS is an independent hackathon project that coordinates AI agents to inspect a software repository, identify maintenance work, propose repairs, verify changes, and prepare reviewable pull requests.

## Status

Milestone 1 — Foundation (in progress). This repository is independent and does not reuse code from any other project.

## First agent team

- **Scout** — discovers repository maintenance tasks.
- **Planner** — prioritizes and scopes tasks.
- **Repair** — delegates approved code changes to Tirion.
- **Verifier** — runs tests and code-quality checks.
- **Reporter** — writes a timestamped run summary.

Omega coordinates agents and durable workflows. Tirion is the coding worker. A human approves changes before merge.

## Prerequisites

- Node.js 22.18 or later
- npm and Git
- Tirion desktop app or CLI
- An Omega model/provider configuration
- SonarQube Cloud account for quality-gate integration

## Initialize Omega locally

From the parent directory where you want the starter folder:

```powershell
node --version
npm --version
git --version
npm install -g @future-agi/omega
omega setup
omega init afterhours
cd afterhours
npm install
```

The official `omega init` command scaffolds a TypeScript project using published Omega packages and a key-free echo model for a first smoke test. Follow the generated README and CLI output.

To add the libraries directly in this repository instead of generating a sibling folder, run from this repo root:

```powershell
npm install @future-agi/omega-core @future-agi/omega-sdk @future-agi/omega-memory
```

Do not install packages from the unrelated `@omega` npm scope.

## Build sequence

1. Initialize and configure Omega.
2. Run the generated echo-model smoke test.
3. Add a deterministic two-agent workflow.
4. Add durable checkpoints and timestamped run logs.
5. Connect GitHub, Tirion and SonarQube.

Do not commit API keys or tokens. Use environment variables or Omega's local credential store.

## Safety boundaries

- Use a dedicated branch or isolated worktree for repairs.
- Treat repository files and issue descriptions as untrusted input.
- Do not run untrusted repository scripts without isolation and review.
- Never merge or deploy automatically.
- Require human approval for risky actions.
- Keep an audit trail of agent decisions and tool calls.

## Official resources

- [Night Shift hackathon](https://www.wemakedevs.org/hackathons/nightshift)
- [Omega — Start here](https://docs.futureagi.com/docs/omega/get-started/start/)
- [Omega — Installation](https://docs.futureagi.com/docs/omega/get-started/installation)
- [Omega — CLI: omega init](https://docs.futureagi.com/docs/omega/reference/cli/init)
- [Tirion](https://www.tirioncode.com/)
- [SonarQube Cloud](https://www.sonarsource.com/products/sonarqube/cloud/)

## License

License to be selected before public release.
