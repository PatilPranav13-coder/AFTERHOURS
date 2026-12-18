import { runPlanningTeam } from "./team.js";

const objective = process.argv.slice(2).join(" ").trim()
  || "Prepare a safe initial maintenance plan for the AFTERHOURS repository. Identify what must be inspected before any code changes are proposed.";

try {
  const run = await runPlanningTeam(objective);

  for (const step of run.steps) {
    console.log(`\n[${step.status}] ${step.nodeId}`);
    console.log(
      typeof step.output === "string"
        ? step.output
        : JSON.stringify(step.output ?? null, null, 2)
    );
  }

  console.log(`\nAFTERHOURS team status: ${run.status}`);

  if (run.status !== "succeeded") {
    process.exitCode = 1;
  }
} catch (error) {
  console.error("AFTERHOURS run failed:", error);
  process.exitCode = 1;
}
