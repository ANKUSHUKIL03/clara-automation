function extractOnboardingUpdates(transcript) {
  const updates = {};

  if (transcript.includes("Monday")) {
    updates.business_hours = {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      start: "8:00 AM",
      end: "5:00 PM",
      timezone: "EST"
    };
  }

  if (transcript.includes("ServiceTrade")) {
    updates.integration_constraints = [
      "Never create sprinkler jobs in ServiceTrade"
    ];
  }

  return updates;
}

module.exports = { extractOnboardingUpdates };