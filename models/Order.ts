import { Schema, model, models } from "mongoose";

export type OrderProductItem = {
  productId: string;
  title: string;
  image: string;
  quantity: number;
  price: number;
};

export type OrderDocument = {
  userId?: string;
  products: OrderProductItem[];
  totalPrice: number;
  paymentMethod: "card" | "upi" | "cod";
  paymentReference?: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  address: {
    fullName: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
};

const orderProductSchema = new Schema<OrderProductItem>(
  {
    productId: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const orderSchema = new Schema<OrderDocument>(
  {
    userId: { type: String, required: false, index: true },
    products: {
      type: [orderProductSchema],
      required: true,
      validate: {
        validator: (value: OrderProductItem[]) => Array.isArray(value) && value.length > 0,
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

export const Order = models.Order || model<OrderDocument>("Order", orderSchema);
