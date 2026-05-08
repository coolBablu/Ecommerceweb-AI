import { Schema, model, models } from "mongoose";

export type ProductDocument = {
  title: string;
  description: string;
  category: string;
  price: number;
  images: string[];
  stock: number;
  ratings: number;
};

const productSchema = new Schema<ProductDocument>(
  {
    title: { type: String, required: true, trim: true, minlength: 2, maxlength: 140 },
    description: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (value: string[]) => Array.isArray(value) && value.length > 0,
        message: "At least one product image is required.",
      },
    },
    stock: { type: Number, required: true, min: 0, default: 0 },
    ratings: { type: Number, min: 0, max: 5, default: 0 },
  },
  { timestamps: true, versionKey: false },
);

export const Product = models.Product || model<ProductDocument>("Product", productSchema);
