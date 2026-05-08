import { Schema, model, models } from "mongoose";

export type TestimonialDocument = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

const testimonialSchema = new Schema<TestimonialDocument>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    role: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    quote: { type: String, required: true, trim: true, minlength: 12, maxlength: 500 },
    rating: { type: Number, required: true, min: 1, max: 5 },
    avatar: { type: String, required: true, trim: true },
  },
  { timestamps: true, versionKey: false },
);

export const Testimonial =
  models.Testimonial || model<TestimonialDocument>("Testimonial", testimonialSchema);
