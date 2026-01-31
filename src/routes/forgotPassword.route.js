const express = require("express");
const prisma = require("../config/prisma");
const { validateForgotPassword, generateResetPasswordToken } =
  require("../middleware/auth.middleware");
const { forgotPasswordSchema } = require("../validators/auth.schema");

const router = express.Router();

router.post("/", validateForgotPassword, async (req, res) => {
  try {
    const result = forgotPasswordSchema.safeParse(req.body)
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues })
    }
    const { email } = result.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const reset_token = generateResetPasswordToken(user);

    res.json({
      message: "Password reset token generated",
      reset_token,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;