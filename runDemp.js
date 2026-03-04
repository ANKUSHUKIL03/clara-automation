const fs = require("fs");
const path = require("path");
const { extractDemoData } = require("./scripts/extractDemo");
const { generateAgentSpec } = require("./scripts/generateAgent");

const demoFolder = "./dataset/demo";

fs.readdirSync(demoFolder).forEach(file => {
  const transcript = fs.readFileSync(path.join(demoFolder, file), "utf8");

  const memo = extractDemoData(transcript);
  memo.account_id = file.replace(".txt", "");

  const outputPath = `./outputs/accounts/${memo.account_id}/v1`;

  fs.mkdirSync(outputPath, { recursive: true });

  fs.writeFileSync(`${outputPath}/memo.json`, JSON.stringify(memo, null, 2));

  const agentSpec = generateAgentSpec(memo, "v1");

  fs.writeFileSync(`${outputPath}/agent_spec.json`, JSON.stringify(agentSpec, null, 2));

  console.log(`Processed ${file} → v1 created`);
});