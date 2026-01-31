const express = require("express");
const bcrypt = require("bcrypt");
const prisma = require("../config/prisma");
const {
  verifyMainToken,
} = require("../middleware/auth.middleware");
const { changePasswordSchema } = require("../validators/auth.schema");

const router = express.Router();

router.post(
  "/",
  verifyMainToken,
  async (req, res) => {
    try {
      const result = changePasswordSchema.safeParse(req.body)
      if (!result.success) {
        return res.status(400).json({ message: result.error.issues })
      }
      const { old_password, new_password } = result.data;
      const userId = req.user.user_id;

      const user = await prisma.user.findUnique({
        where: { user_id: userId },
      });

      if (!user)
        return res.status(404).json({ message: "User not found" });

      const valid = await bcrypt.compare(old_password, user.password);
      if (!valid)
        return res.status(401).json({ message: "Old password incorrect" });

      const hashed = await bcrypt.hash(new_password, 10);

      await prisma.user.update({
        where: { user_id: userId },
        data: { password: hashed },
      });

      res.json({ message: "Password changed successfully" });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }
);

module.exports = router;
