const mongoose = require("mongoose");

const orderProductSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: false, index: true },
    products: {
      type: [orderProductSchema],
      required: true,
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "Order must contain at least one product.",
      },
    },
    totalPrice: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, enum: ["card", "upi", "cod"], required: true },
    paymentReference: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
      required: true,
      index: true,
    },
    address: {
      fullName: { type: String, required: true, trim: true, minlength: 2 },
      line1: { type: String, required: true, trim: true, minlength: 3 },
      line2: { type: String, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      postalCode: { type: String, required: true, trim: true },
      country: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
      required: true,
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
module.exports = { Order };
