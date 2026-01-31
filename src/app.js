const express = require("express");
const cors = require("cors");

const registerRoute = require("./routes/register.route");
const loginRoute = require("./routes/login.route");
const changePasswordRoute = require("./routes/changePassword.route");
const forgotPasswordRoute = require("./routes/forgotPassword.route");
const resetPasswordRoute = require("./routes/resetPassword.route");
const refreshTokenRoute = require("./routes/refreshToken.route");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth/register", registerRoute);
app.use("/api/auth/login", loginRoute);
app.use("/api/auth/change-password", changePasswordRoute);
app.use("/api/auth/forgot-password", forgotPasswordRoute);
app.use("/api/auth/reset-password", resetPasswordRoute);
app.use("/api/auth/refresh-token", refreshTokenRoute);

module.exports = app;