const db = require("../config/db");
const { calculateConfidence } = require("../services/confidence");
const { v4: uuidv4 } = require("uuid");

exports.submitReport = async (req, res) => {
  try {
    const { type, location_id } = req.body;
    const user_id = req.user.user_id; // JWT token theke ashe

    // 1. Basic Validation
    if (!type || !location_id) {
      return res.status(400).json({ error: "Missing type or location_id" });
    }

    // 2. Report insert kora
    const client_uuid = uuidv4();
    await db.query(
      "INSERT INTO reports (user_id, location_id, type, reported_at, client_uuid) VALUES (?, ?, ?, NOW(), ?)",
      [user_id, location_id, type, client_uuid],
    );

    // 3. Jodi OFF report hoy, tahole confidence check korbo
    if (type === "OFF") {
      const result = await calculateConfidence(location_id);

      // Jodi score 40 er beshi hoy ar unique user 2 er beshi hoy
      if (result && result.score >= 40 && result.uniqueUsers >= 2) {
        // Dekho ei area te kono open incident ache kina
        const [existing] = await db.query(
          "SELECT * FROM incidents WHERE location_id = ? AND status = 'open'",
          [location_id],
        );

        let incidentId;

        if (existing.length > 0) {
          // Update existing incident
          incidentId = existing[0].incident_id;
          await db.query(
            "UPDATE incidents SET confidence_score = ?, classification = ? WHERE incident_id = ?",
            [result.score, result.classification, incidentId],
          );
        } else {
          // Create new incident
          const [newIncident] = await db.query(
            "INSERT INTO incidents (location_id, confidence_score, classification, start_time, status) VALUES (?, ?, ?, NOW(), ?)",
            [location_id, result.score, result.classification, "open"],
          );
          incidentId = newIncident.insertId;
        }

        // Link latest reports to this incident
        await db.query(
          "UPDATE reports SET incident_id = ? WHERE location_id = ? AND type = 'OFF' AND reported_at >= NOW() - INTERVAL 30 MINUTE",
          [incidentId, location_id],
        );

        return res.status(201).json({
          message: "Report submitted. Incident detected/updated!",
          score: result.score,
          classification: result.classification,
        });
      }
    }

    res
      .status(201)
      .json({
        message: "Report submitted successfully (No incident detected yet).",
      });
  } catch (error) {
    console.error("Report Error:", error);
    res.status(500).json({ error: error.message });
  }
};
