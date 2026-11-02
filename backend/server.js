const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
require("dotenv").config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json()); // JSON ডাটা রিসিভ করার জন্য
app.use(morgan("dev"));

// রাউট ইমপোর্ট করা
const authRoutes = require("./src/routes/authRoutes");
const reportRoutes = require("./src/routes/reportRoutes");

// রাউট ব্যবহার করা
app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);

// হেলথ চেক
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "PowerPulse backend running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
