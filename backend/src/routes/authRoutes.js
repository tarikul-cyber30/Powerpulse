const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// রেজিস্ট্রেশন রাউট
router.post("/register", authController.register);

// লগইন রাউট
router.post("/login", authController.login);

module.exports = router;
