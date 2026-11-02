const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");

// Tomar file er nam onujayi require koro
const { verifyToken } = require("../middleware/authMiddleware");

// POST /api/reports (verifyToken middleware use koro)
router.post("/", verifyToken, reportController.submitReport);

module.exports = router;
