const express = require("express");
const { Category } = require("../models/Category");
const { asyncHandler, HttpError } = require("../utils/http");
const { requireAdmin } = require("../middlewares/requireAdmin");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const categories = await Category.find().sort({ createdAt: -1 }).lean();
    res.json(categories);
  }),
);

router.post(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { name, slug, description } = req.body;
    if (!name || !slug) {
      throw new HttpError(400, "Name and slug are required.");
    }

    const exists = await Category.findOne({ $or: [{ name }, { slug }] }).lean();
    if (exists) throw new HttpError(409, "Category with same name or slug already exists.");

    const category = await Category.create({ name, slug, description });
    res.status(201).json(category);
  }),
);

module.exports = router;
