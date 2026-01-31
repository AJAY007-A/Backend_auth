const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");
const { validateLogin } = require("../middleware/auth.middleware");
const { loginSchema } = require("../validators/auth.schema");

const router = express.Router();

router.post("/", validateLogin, async (req, res) => {
  try {
    const result = loginSchema.safeParse(req.body)
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues })
    }
    const { email, password } = result.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
      return res.status(401).json({ message: "Invalid credentials" });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid)
      return res.status(401).json({ message: "Invalid credentials" });

    const temp_key = jwt.sign(
      { user_id: user.user_id, email: user.email },
      process.env.JWT_TEMP_SECRET,
      { expiresIn: "30m" }
    );

    const main_key = jwt.sign(
      { user_id: user.user_id, email: user.email, temp_key },
      process.env.JWT_MAIN_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ message: "Login successful", temp_key, main_key });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
