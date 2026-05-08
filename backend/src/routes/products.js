const express = require("express");
const mongoose = require("mongoose");
const { Product } = require("../models/Product");
const { asyncHandler, HttpError, normalizePagination } = require("../utils/http");
const { requireAdmin } = require("../middlewares/requireAdmin");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = normalizePagination(req.query);
    const sortBy = req.query.sortBy || "createdAt";
    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;
    const filter = {};

    if (req.query.category) filter.category = req.query.category;

    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: "i" } },
        { description: { $regex: req.query.search, $options: "i" } },
      ];
    }

    const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined;
    const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined;
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {
        ...(minPrice !== undefined ? { $gte: minPrice } : {}),
        ...(maxPrice !== undefined ? { $lte: maxPrice } : {}),
      };
    }

    const [products, total] = await Promise.all([
      Product.find(filter).sort({ [sortBy]: sortOrder }).skip(skip).limit(limit).lean(),
      Product.countDocuments(filter),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));
    res.json({
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    });
  }),
);

router.post(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  }),
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new HttpError(400, "Invalid product id.");
    }
    const product = await Product.findById(req.params.id).lean();
    if (!product) throw new HttpError(404, "Product not found.");
    res.json(product);
  }),
);

router.put(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new HttpError(400, "Invalid product id.");
    }
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!product) throw new HttpError(404, "Product not found.");
    res.json(product);
  }),
);

router.delete(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new HttpError(400, "Invalid product id.");
    }
    const deleted = await Product.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new HttpError(404, "Product not found.");
    res.json({ message: "Product deleted successfully." });
  }),
);

module.exports = router;
