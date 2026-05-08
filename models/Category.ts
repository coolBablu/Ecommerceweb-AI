import { Schema, model, models } from "mongoose";

export type CategoryDocument = {
  name: string;
  slug: string;
  description?: string;
};

const categorySchema = new Schema<CategoryDocument>(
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

export const Category = models.Category || model<CategoryDocument>("Category", categorySchema);
