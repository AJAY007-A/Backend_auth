const jwt = require("jsonwebtoken");

exports.generateTempToken = (payload) =>
  jwt.sign(payload, process.env.JWT_TEMP_SECRET, { expiresIn: "30m" });

exports.generateMainToken = (payload) =>
  jwt.sign(payload, process.env.JWT_MAIN_SECRET, { expiresIn: "2h" });

exports.generateResetToken = (user) =>
  jwt.sign(
    { user_id: user.user_id, email: user.email },
    process.env.JWT_RESET_SECRET,
    { expiresIn: "15m" }
  );