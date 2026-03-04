function generateAgentSpec(memo, version) {
  return {
    agent_name: memo.company_name + " AI Agent",
    version: version,
    voice_style: "Professional and calm",
    system_prompt: `
Business Hours Flow:
- Greet caller
- Ask purpose
- Collect name and phone number
- Route or transfer
- If transfer fails, apologize and confirm callback
- Ask if anything else
- Close call

After Hours Flow:
- Greet caller
- Confirm emergency
- If emergency: collect name, phone, address immediately
- Attempt transfer
- If transfer fails: assure quick follow-up
- If non-emergency: collect details and confirm callback during business hours
- Ask if anything else
- Close call
`,
    call_transfer_protocol: "Attempt transfer for 60 seconds before fallback",
    transfer_fail_protocol: "Apologize and confirm dispatch will follow up",
    key_variables: {
      timezone: memo.business_hours.timezone || "Unknown",
      business_hours: memo.business_hours,
      emergency_definition: memo.emergency_definition
    }
  };
}

module.exports = { generateAgentSpec };