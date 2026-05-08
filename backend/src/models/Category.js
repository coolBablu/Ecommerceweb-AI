const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
      unique: true,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-friendly."],
      unique: true,
    },
    description: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true, versionKey: false },
);

const Category = mongoose.models.Category || mongoose.model("Category", categorySchema);
module.exports = { Category };
