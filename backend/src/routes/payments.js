const express = require("express");
const { createHmac } = require("crypto");
const Razorpay = require("razorpay");
const { asyncHandler, HttpError } = require("../utils/http");

const router = express.Router();

router.post(
  "/razorpay/order",
  asyncHandler(async (req, res) => {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      throw new HttpError(500, "Razorpay keys are not configured.");
    }

    const amount = Number(req.body.amount);
    if (!amount || amount <= 0) {
      throw new HttpError(400, "Invalid payment amount.");
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: req.body.receipt || `order_${Date.now()}`,
    });

    res.json({ id: order.id, amount: order.amount, currency: order.currency, key: keyId });
  }),
);

router.post(
  "/razorpay/verify",
  asyncHandler(async (req, res) => {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) throw new HttpError(500, "Razorpay secret is not configured.");

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      throw new HttpError(400, "Payment verification payload is incomplete.");
    }

    const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expected = createHmac("sha256", keySecret).update(payload).digest("hex");
    if (expected !== razorpay_signature) {
      throw new HttpError(400, "Invalid payment signature.");
    }

    res.json({ verified: true, paymentId: razorpay_payment_id, orderId: razorpay_order_id });
  }),
);

module.exports = router;
