const express = require("express");
const mongoose = require("mongoose");
const { Testimonial } = require("../models/Testimonial");
const { asyncHandler, HttpError } = require("../utils/http");
const { requireAdmin } = require("../middlewares/requireAdmin");

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 }).lean();
    res.json(testimonials);
  }),
);

router.post(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const testimonial = await Testimonial.create(req.body);
    res.status(201).json(testimonial);
  }),
);

router.put(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new HttpError(400, "Invalid testimonial id.");
    }
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!testimonial) throw new HttpError(404, "Testimonial not found.");
    res.json(testimonial);
  }),
);

router.delete(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new HttpError(400, "Invalid testimonial id.");
    }
    const deleted = await Testimonial.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw new HttpError(404, "Testimonial not found.");
    res.json({ message: "Testimonial deleted." });
  }),
);

module.exports = router;
