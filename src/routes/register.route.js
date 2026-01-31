const express = require("express");
const bcrypt = require("bcrypt");
const prisma = require("../config/prisma");
const { validateRegister } = require("../middleware/auth.middleware");
const { registerSchema } = require("../validators/auth.schema");

const router = express.Router();

router.post("/", validateRegister, async (req, res) => {
  try {
    const result = registerSchema.safeParse(req.body)
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues })
    }
    const { user_name, email, password } = result.data;

    const hashedPassword = await bcrypt.hash(password, 10);

    const new_user = await prisma.user.create({
      data: {
        user_name,
        email,
        password: hashedPassword,
      },
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        user_id: new_user.user_id,
        user_name: new_user.user_name,
        email: new_user.email,
      },
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
