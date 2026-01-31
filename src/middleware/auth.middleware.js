const jwt = require("jsonwebtoken");

function validateRegister(req, res, next) {
  const { user_name, email, password } = req.body;

  if (!user_name || !email || !password) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  next();
}



function validateForgotPassword(req, res, next) {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "Email is required",
    });
  }

  next();
}

function validateResetPassword(req, res, next) {
  const { token, new_password } = req.body;

  if (!token || !new_password) {
    return res.status(400).json({
      message: "Token and new password are required",
    });
  }

  next();
}

function validateRefreshToken(req, res, next) {
  const { temp_key } = req.body;

  if (!temp_key) {
    return res.status(400).json({
      message: "temp_key is required",
    });
  }

  next();
}

function generateResetPasswordToken(user) {
  const secret =
    process.env.JWT_RESET_SECRET || "reset_" + user.password;

  return jwt.sign(
    { user_id: user.user_id, email: user.email },
    secret,
    { expiresIn: "15m" }
  );
}

function verifyMainToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_MAIN_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = {
  validateRegister,
  validateLogin,
  validateForgotPassword,
  validateResetPassword,
  validateRefreshToken,
  generateResetPasswordToken,
  verifyMainToken,
};