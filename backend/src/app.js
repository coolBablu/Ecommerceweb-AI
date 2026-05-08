const express = require("express");
const cors = require("cors");
const { HttpError } = require("./utils/http");
const productsRouter = require("./routes/products");
const ordersRouter = require("./routes/orders");
const testimonialsRouter = require("./routes/testimonials");
const usersRouter = require("./routes/users");
const categoriesRouter = require("./routes/categories");
const authRouter = require("./routes/auth");
const paymentsRouter = require("./routes/payments");

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || true,
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "kiddynest-backend" });
});

app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/testimonials", testimonialsRouter);
app.use("/api/users", usersRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/auth", authRouter);
app.use("/api/payments", paymentsRouter);

app.use((_req, _res, next) => {
  next(new HttpError(404, "Endpoint not found."));
});

app.use((error, _req, res, _next) => {
  const statusCode = Number(error.statusCode || error.status || 500);
  const message =
    typeof error.message === "string" && error.message.trim()
      ? error.message
      : "Internal server error.";
  if (statusCode >= 500) {
    // eslint-disable-next-line no-console
    console.error(error);
  }
  res.status(statusCode).json({ message });
});

module.exports = { app };
