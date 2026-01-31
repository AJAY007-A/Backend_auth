const { z } = require("zod");

const registerSchema = z.object({
    user_name: z.string().trim().min(3, "Name must be at least 3 characters long"),
    email: z.string().trim().email("Invalid email address"),
    password: z.string().trim().min(10, "Password must be at least 10 characters long"),
});

const loginSchema = z.object({
    email: z.string().trim().email("Invalid email address"),
    password: z.string().trim().min(10, "Password must be at least 10 characters long")
})

const changePasswordSchema = z.object({
    old_password: z.string().min(10),
    new_password: z.string().min(10),
});

const forgotPasswordSchema = z.object({
    email: z.string().email(),
});

const resetPasswordSchema = z.object({
    token: z.string(),
    new_password: z.string().min(10),
});

module.exports = {
    registerSchema,
    loginSchema,
    changePasswordSchema,
    forgotPasswordSchema,
    resetPasswordSchema,
};
