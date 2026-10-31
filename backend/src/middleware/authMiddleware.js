const jwt = require("jsonwebtoken");

// টোকেন ভেরিফাই করার মিডলওয়্যার
exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res
      .status(401)
      .json({ message: "Access Denied. No token provided." });

  const token = authHeader.split(" ")[1]; // Bearer <token>
  if (!token)
    return res
      .status(401)
      .json({ message: "Access Denied. Invalid token format." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // টোকেনের ভেতরের ডাটা (user_id, role) req.user-এ সেভ হবে
    next();
  } catch (error) {
    res.status(400).json({ message: "Invalid Token" });
  }
};

// শুধুমাত্র অ্যাডমিন বা টেকনিশিয়ান ঢুকতে পারবে
exports.isAdminOrTech = (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "technician") {
    return res
      .status(403)
      .json({ message: "Access Denied. Only Admin or Technician allowed." });
  }
  next();
};
