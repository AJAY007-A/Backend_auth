const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");
const { validateResetPassword } =
  require("../middleware/auth.middleware");
const { resetPasswordSchema } = require("../validators/auth.schema");

const router = express.Router();

router.post("/", validateResetPassword, async (req, res) => {
  try {
    const result = resetPasswordSchema.safeParse(req.body)
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues })
    }
    const { token, new_password } = result.data;

    const decoded = jwt.verify(token, process.env.JWT_RESET_SECRET);

    const user = await prisma.user.findUnique({
      where: { email: decoded.email },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    const hashed = await bcrypt.hash(new_password, 10);

    await prisma.user.update({
      where: { email: user.email },
      data: { password: hashed },
    });

    res.json({ message: "Password reset successful" });
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired reset token" });
  }
});

module.exports = router;