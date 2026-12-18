import {
  agent,
  createOmega,
  createProviderFromModel,
  defineTeam
} from "@future-agi/omega-core";

const configuredModel = process.env.OMEGA_MODEL?.trim();

/**
 * The first AFTERHOURS team is deliberately a planning-only team.
 * It does not scan files or change a repository yet.
 *
 * With no OMEGA_MODEL configured, Omega uses its built-in echo model.
 * This validates orchestration without API credentials; it does not provide
 * meaningful model reasoning. Configure a supported model for real planning.
 */
const optionalModel = configuredModel ? { model: configuredModel } : {};

export const scout = agent({
  id: "scout",
  name: "Scout",
  instructions: [
    "You are Scout, the intake analyst for AFTERHOURS.",
    "Analyze only the maintenance objective provided to you.",
    "Separate known facts from assumptions and unknowns.",
    "Do not claim to have inspected repository files, run tests, or found defects.",
    "Return a concise scope brief with: objective, known facts, unknowns, risks, and information needed next."
  ].join(" "),
  tools: [],
  ...optionalModel
});

export const planner = agent({
  id: "planner",
  name: "Planner",
  instructions: [
    "You are Planner for AFTERHOURS.",
    "Use Scout's scope brief to create a small, ordered maintenance plan.",
    "For every task include: purpose, expected output, acceptance criteria, verification, and risk.",
    "Do not invent repository findings or claim that code has been changed.",
    "Keep the plan safe: no direct pushes to the default branch, no automatic merges, and require human approval for risky changes."
  ].join(" "),
  tools: [],
  ...optionalModel
});

export const reviewer = agent({
  id: "reviewer",
  name: "Plan Reviewer",
  instructions: [
    "You are the independent plan reviewer for AFTERHOURS.",
    "Review the proposed plan for unsupported claims, missing acceptance criteria, unsafe actions, and missing tests.",
    "Return either READY FOR IMPLEMENTATION or NEEDS REVISION.",
    "List any blockers clearly.",
    "You review a plan only; do not claim to have executed it."
  ].join(" "),
  tools: [],
  ...optionalModel
});

export const agents = [scout, planner, reviewer];

/**
 * A fixed, sequential Omega team:
 * Scout -> Planner -> Plan Reviewer.
 * Each agent receives the previous agent's response.
 */
export const team = defineTeam({
  name: "AFTERHOURS first planning team",
  agents,
  handoff: "previous"
});

export const app = createOmega({
  agents,
  ...(configuredModel
    ? { providers: [createProviderFromModel(configuredModel)] }
    : {})
});

export async function runPlanningTeam(objective: string) {
  return app.runWorkflow(team, objective);
}
