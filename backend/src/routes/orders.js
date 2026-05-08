const express = require("express");
const mongoose = require("mongoose");
const { Order } = require("../models/Order");
const { asyncHandler, HttpError } = require("../utils/http");
const { requireAdmin } = require("../middlewares/requireAdmin");

const router = express.Router();

router.get(
  "/",
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    res.json(orders);
  }),
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const payload = {
      ...req.body,
      status: req.body.status || "pending",
      paymentStatus: req.body.paymentStatus || "pending",
    };
    const order = await Order.create(payload);
    res.status(201).json(order);
  }),
);

router.put(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new HttpError(400, "Invalid order id.");
    }
    const updated = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) throw new HttpError(404, "Order not found.");
    res.json(updated);
  }),
);

module.exports = router;
