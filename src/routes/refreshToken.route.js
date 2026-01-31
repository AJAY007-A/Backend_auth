const express = require("express");
const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");
const { validateRefreshToken } =
  require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", validateRefreshToken, async (req, res) => {
  try {
    const { temp_key } = req.body;

    const decoded = jwt.verify(
      temp_key,
      process.env.JWT_TEMP_SECRET
    );

    const user = await prisma.user.findUnique({
      where: { user_id: decoded.user_id },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    const new_temp_key = jwt.sign(
      { user_id: user.user_id, email: user.email },
      process.env.JWT_TEMP_SECRET,
      { expiresIn: "30m" }
    );

    const main_key = jwt.sign(
      { user_id: user.user_id, email: user.email, temp_key: new_temp_key },
      process.env.JWT_MAIN_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ message: "Token refreshed", temp_key: new_temp_key, main_key });
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired temp token" });
  }
});

module.exports = router;
