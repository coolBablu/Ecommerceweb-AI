const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 2, maxlength: 140 },
    description: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "At least one product image is required.",
      },
    },
    stock: { type: Number, required: true, min: 0, default: 0 },
    ratings: { type: Number, min: 0, max: 5, default: 0 },
  },
  { timestamps: true, versionKey: false },
);

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
module.exports = { Product };
