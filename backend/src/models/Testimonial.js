const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    role: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    quote: { type: String, required: true, trim: true, minlength: 12, maxlength: 500 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    avatar: { type: String, required: true, trim: true },
  },
  { timestamps: true, versionKey: false },
);

const Testimonial =
  mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema);

module.exports = { Testimonial };
