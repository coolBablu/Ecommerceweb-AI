const express = require("express");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const { User } = require("../models/User");
const { asyncHandler, HttpError, normalizePagination } = require("../utils/http");
const { requireAdmin } = require("../middlewares/requireAdmin");

const router = express.Router();

router.get(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = normalizePagination(req.query);
    const q = (req.query.q || "").trim();
    const role = req.query.role;
    const status = req.query.status;
    const filter = {};

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
      ];
    }
    if (role === "admin" || role === "customer") filter.role = role;
    if (status === "active") filter.isActive = true;
    if (status === "inactive") filter.isActive = false;

    const [users, total] = await Promise.all([
      User.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("_id name email role isActive createdAt")
        .lean(),
      User.countDocuments(filter),
    ]);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    res.json({
      data: users.map((item) => ({
        ...item,
        _id: String(item._id),
        createdAt:
          item.createdAt instanceof Date ? item.createdAt.toISOString() : String(item.createdAt),
      })),
      meta: { page, limit, total, totalPages, hasNextPage: page < totalPages, hasPreviousPage: page > 1 },
    });
  }),
);

router.put(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new HttpError(400, "Invalid user id.");
    }
    const payload = { ...req.body };
    if (payload.newPassword) {
      payload.password = await bcrypt.hash(payload.newPassword, 10);
      delete payload.newPassword;
    }

    const updated = await User.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    })
      .select("_id name email role isActive createdAt")
      .lean();
    if (!updated) throw new HttpError(404, "User not found.");
    res.json({
      ...updated,
      _id: String(updated._id),
      createdAt:
        updated.createdAt instanceof Date
          ? updated.createdAt.toISOString()
          : String(updated.createdAt),
    });
  }),
);

module.exports = router;
