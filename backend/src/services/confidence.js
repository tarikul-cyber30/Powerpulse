const db = require("../config/db");

async function calculateConfidence(location_id) {
  try {
    // 1. Last 30 minutes er report ber koro
    const [reports] = await db.query(
      `
      SELECT r.user_id, r.type, r.reported_at, u.reliability_score 
      FROM reports r 
      JOIN users u ON r.user_id = u.user_id
      WHERE r.location_id = ? AND r.reported_at >= NOW() - INTERVAL 30 MINUTE
    `,
      [location_id],
    );

    const offReports = reports.filter((r) => r.type === "OFF");
    if (offReports.length === 0) return null;

    // 2. Unique users (Alada alada user)
    const uniqueUsers = new Set(offReports.map((r) => r.user_id)).size;

    // 3. Score calculation (Max 100)
    // Report count x 3 (Max 30)
    let reportScore = Math.min(offReports.length * 3, 30);

    // Unique Users x 8 (Max 40)
    let userScore = Math.min(uniqueUsers * 8, 40);

    // Reliability Score (Average x 10) (Max 10)
    let totalReliability = offReports.reduce(
      (sum, r) => sum + parseFloat(r.reliability_score || 0.5),
      0,
    );
    let avgReliability = totalReliability / offReports.length;
    let reliabilityScore = Math.min(avgReliability * 10, 10);

    // Base Score
    let score = reportScore + userScore + reliabilityScore;

    // Classification logic
    let classification = "low";
    if (score >= 90) classification = "confirmed";
    else if (score >= 70) classification = "probable";
    else if (score >= 40) classification = "possible";

    return {
      score: Math.min(score, 100),
      classification: classification,
      uniqueUsers: uniqueUsers,
      reportCount: offReports.length,
    };
  } catch (error) {
    console.error("Confidence Error:", error);
    return null;
  }
}

module.exports = { calculateConfidence };
