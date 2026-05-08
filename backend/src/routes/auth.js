const express = require("express");
const bcrypt = require("bcryptjs");
const { User } = require("../models/User");
const { asyncHandler, HttpError } = require("../utils/http");
const { requireAuth } = require("../middlewares/requireAuth");
const { signAuthToken } = require("../utils/jwt");

const router = express.Router();

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new HttpError(400, "Email and password are required.");
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const normalizedPassword = String(password);
    const adminEmail = process.env.AUTH_ADMIN_EMAIL?.toLowerCase().trim();
    const adminPassword = process.env.AUTH_ADMIN_PASSWORD;

    let user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (
      adminEmail &&
      adminPassword &&
      normalizedEmail === adminEmail &&
      normalizedPassword === adminPassword
    ) {
      const hashedPassword = await bcrypt.hash(normalizedPassword, 10);
      if (!user) {
        user = await User.create({
          name: "Store Admin",
          email: normalizedEmail,
          password: hashedPassword,
          role: "admin",
          isActive: true,
        });
      } else {
        const hasSamePassword = user.password
          ? await bcrypt.compare(normalizedPassword, user.password)
          : false;
        if (!hasSamePassword || user.role !== "admin" || user.isActive === false) {
          user.password = hashedPassword;
          user.role = "admin";
          user.isActive = true;
          await user.save();
        }
      }
    }

    if (!user || !user.password) {
      throw new HttpError(401, "Invalid credentials.");
    }
    if (user.isActive === false) {
      throw new HttpError(403, "Your account is inactive.");
    }

    const isPasswordValid = await bcrypt.compare(normalizedPassword, user.password);
    if (!isPasswordValid) {
      throw new HttpError(401, "Invalid credentials.");
    }

    const userPayload = {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const token = signAuthToken(userPayload);

    res.json({ token, user: userPayload });
  }),
);

router.get(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json({
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  }),
);

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      throw new HttpError(400, "Name, email and password are required.");
    }
    if (String(password).length < 8) {
      throw new HttpError(400, "Password must be at least 8 characters.");
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const reservedAdminEmail = process.env.AUTH_ADMIN_EMAIL?.toLowerCase().trim();
    if (reservedAdminEmail && normalizedEmail === reservedAdminEmail) {
      throw new HttpError(403, "This email is reserved for admin setup.");
    }

    const existing = await User.findOne({ email: normalizedEmail }).lean();
    if (existing) throw new HttpError(409, "Email is already registered.");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "customer",
    });

    res.status(201).json({
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    });
  }),
);

router.post(
  "/logout",
  asyncHandler(async (_req, res) => {
    res.json({ success: true });
  }),
);

module.exports = router;
