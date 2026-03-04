const fs = require("fs");

function extractDemoData(transcript) {
  const memo = {
    account_id: "",
    company_name: "",
    business_hours: {
      days: [],
      start: "",
      end: "",
      timezone: ""
    },
    office_address: "",
    services_supported: [],
    emergency_definition: [],
    emergency_routing_rules: {},
    non_emergency_routing_rules: {},
    call_transfer_rules: {},
    integration_constraints: [],
    after_hours_flow_summary: "",
    office_hours_flow_summary: "",
    questions_or_unknowns: [],
    notes: ""
  };

  // Basic extraction logic
  if (transcript.includes("Fire")) {
    memo.company_name = "Fire Company";
  } else {
    memo.questions_or_unknowns.push("Company name not clearly mentioned");
  }

  if (transcript.toLowerCase().includes("emergency")) {
    memo.emergency_definition.push("Emergency mentioned but not fully defined");
  } else {
    memo.questions_or_unknowns.push("Emergency definition missing");
  }

  memo.notes = "Generated from demo transcript (v1)";

  return memo;
}

module.exports = { extractDemoData };