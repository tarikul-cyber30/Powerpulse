const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const pool = require("../config/db");
const { verifyToken, isAdminOrTech } = require("../middleware/authMiddleware");

// রেজিস্ট্রেশন রাউট
router.post("/register", authController.register);

// লগইন রাউট
router.post("/login", authController.login);

// সব ইউজারের লিস্ট দেখার রাউট (শুধু অ্যাডমিন/টেকনিশিয়ান পারবে)
router.get("/users", verifyToken, isAdminOrTech, async (req, res) => {
  try {
    const [users] = await pool.query(
      "SELECT user_id, name, email, role FROM users",
    );
    res.json({ message: "User list fetched successfully", data: users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// সব কমপ্লেইন দেখার রাউট (শুধু অ্যাডমিন/টেকনিশিয়ান পারবে)
router.get("/complaints", verifyToken, isAdminOrTech, async (req, res) => {
  try {
    const [complaints] = await pool.query("SELECT * FROM complaints");
    res.json({ message: "Complaints fetched successfully", data: complaints });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// কমপ্লেইন স্ট্যাটাস আপডেট করার রাউট (শুধু অ্যাডমিন/টেকনিশিয়ান পারবে)
router.put('/complaints/:id', verifyToken, isAdminOrTech, async (req, res) => {
    try {
        const complaintId = req.params.id;
        const { status } = req.body;

        await pool.query('UPDATE complaints SET status = ? WHERE complaint_id = ?', [status, complaintId]);
        res.json({ message: "Complaint status updated successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
