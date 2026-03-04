const fs = require("fs");
const path = require("path");
const { extractOnboardingUpdates } = require("./scripts/extractOnboarding");
const { generateAgentSpec } = require("./scripts/generateAgent");

const onboardingFolder = "./dataset/onboarding";

fs.readdirSync(onboardingFolder).forEach(file => {
  const transcript = fs.readFileSync(path.join(onboardingFolder, file), "utf8");
  const account_id = file.replace(".txt", "");

  const v1Path = `./outputs/accounts/${account_id}/v1/memo.json`;
  if (!fs.existsSync(v1Path)) return;

  const oldMemo = JSON.parse(fs.readFileSync(v1Path));
  const updates = extractOnboardingUpdates(transcript);

  const newMemo = { ...oldMemo, ...updates };
  newMemo.notes = "Updated from onboarding (v2)";

  const v2Path = `./outputs/accounts/${account_id}/v2`;
  fs.mkdirSync(v2Path, { recursive: true });

  fs.writeFileSync(`${v2Path}/memo.json`, JSON.stringify(newMemo, null, 2));

  const agentSpec = generateAgentSpec(newMemo, "v2");

  fs.writeFileSync(`${v2Path}/agent_spec.json`, JSON.stringify(agentSpec, null, 2));

  console.log(`Processed ${file} → v2 created`);
});