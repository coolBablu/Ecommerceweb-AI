"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/ui/empty-state";
import { useCart } from "@/hooks/use-cart";
import { buildApiUrl } from "@/lib/api-client";
import { useAppStore } from "@/store/use-app-store";

type CheckoutForm = {
  fullName: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  paymentMethod: "card" | "upi" | "cod";
};

type RazorpaySuccessResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice } = useCart();
  const { clearCart } = useAppStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    email: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    paymentMethod: "card",
  });

  const shippingFee = useMemo(() => (totalPrice > 120 ? 0 : 6), [totalPrice]);
  const grandTotal = totalPrice + shippingFee;

  if (items.length === 0) {
    return (
      <div className="section-shell py-10">
        <EmptyState
          title="Your checkout is empty"
          description="Add products to cart before completing shipping and payment."
        />
      </div>
    );
  }

  function updateField<K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function buildOrderPayload(paymentStatus: "pending" | "paid", paymentReference?: string) {
    return {
      products: items.map((item) => ({
        productId: item.id,
        title: item.title,
        image: item.image,
        quantity: item.quantity,
        price: item.price,
      })),
      totalPrice: grandTotal,
      paymentMethod: form.paymentMethod,
      paymentReference,
      address: {
        fullName: form.fullName,
        line1: form.line1,
        line2: form.line2 || undefined,
        city: form.city,
        state: form.state,
        postalCode: form.postalCode,
        country: form.country,
        phone: form.phone,
      },
      paymentStatus,
      status: "pending",
    };
  }

  async function createOrder(paymentStatus: "pending" | "paid", paymentReference?: string) {
    const response = await fetch(buildApiUrl("/api/orders"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildOrderPayload(paymentStatus, paymentReference)),
    });

    if (!response.ok) {
      const data = (await response.json()) as { message?: string };
      throw new Error(data.message ?? "Unable to place order.");
    }
  }

  async function loadRazorpayScript() {
    if (typeof window === "undefined") return false;
    if ((window as Window & { Razorpay?: unknown }).Razorpay) return true;

    return new Promise<boolean>((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async function openRazorpayCheckout() {
    const orderResponse = await fetch(buildApiUrl("/api/payments/razorpay/order"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: grandTotal, receipt: `kiddynest_${Date.now()}` }),
    });

    if (!orderResponse.ok) {
      const data = (await orderResponse.json()) as { message?: string };
      throw new Error(data.message ?? "Unable to initialize payment.");
    }

    const orderData = (await orderResponse.json()) as {
      id: string;
      amount: number;
      currency: string;
      key: string;
    };

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      throw new Error("Razorpay SDK failed to load.");
    }

    return new Promise<void>((resolve, reject) => {
      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "KiddyNest",
        description: "Kids e-commerce order payment",
        order_id: orderData.id,
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#0B6623" },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            const verifyResponse = await fetch(buildApiUrl("/api/payments/razorpay/verify"), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });

            if (!verifyResponse.ok) {
              const verifyData = (await verifyResponse.json()) as { message?: string };
              throw new Error(verifyData.message ?? "Payment verification failed.");
            }

            await createOrder("paid", response.razorpay_payment_id);
            resolve();
          } catch (error) {
            reject(error);
          }
        },
      };

      const RazorpayCtor = (
        window as unknown as Window & {
          Razorpay: new (options: object) => {
            open: () => void;
            on: (event: string, callback: () => void) => void;
          };
        }
      ).Razorpay;
      const razorpayInstance = new RazorpayCtor(options);
      razorpayInstance.on("payment.failed", () => reject(new Error("Payment failed.")));
      razorpayInstance.open();
    });
  }

  async function handlePlaceOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      if (form.paymentMethod === "cod") {
        await createOrder("pending");
      } else {
        await openRazorpayCheckout();
      }

      clearCart();
      router.push("/order-success");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to place order.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="section-shell py-10">
      <h1 className="font-display text-3xl font-extrabold text-foreground">Checkout</h1>
      <p className="mt-2 text-sm text-muted">Complete shipping, billing and payment details.</p>

      <form onSubmit={handlePlaceOrder} className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-lg font-bold text-foreground">Shipping & Billing Address</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input required value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} placeholder="Full name" className="rounded-xl border border-black/15 px-3 py-2" />
            <input required type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="Email address" className="rounded-xl border border-black/15 px-3 py-2" />
            <input required value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="Phone number" className="rounded-xl border border-black/15 px-3 py-2" />
            <input required value={form.country} onChange={(e) => updateField("country", e.target.value)} placeholder="Country" className="rounded-xl border border-black/15 px-3 py-2" />
            <input required value={form.line1} onChange={(e) => updateField("line1", e.target.value)} placeholder="Address line 1" className="rounded-xl border border-black/15 px-3 py-2 sm:col-span-2" />
            <input value={form.line2} onChange={(e) => updateField("line2", e.target.value)} placeholder="Address line 2 (optional)" className="rounded-xl border border-black/15 px-3 py-2 sm:col-span-2" />
            <input required value={form.city} onChange={(e) => updateField("city", e.target.value)} placeholder="City" className="rounded-xl border border-black/15 px-3 py-2" />
            <input required value={form.state} onChange={(e) => updateField("state", e.target.value)} placeholder="State" className="rounded-xl border border-black/15 px-3 py-2" />
            <input required value={form.postalCode} onChange={(e) => updateField("postalCode", e.target.value)} placeholder="Postal code" className="rounded-xl border border-black/15 px-3 py-2" />
          </div>

          <h2 className="pt-2 text-lg font-bold text-foreground">Payment Method</h2>
          <div className="grid gap-2 sm:grid-cols-3">
            {[
              { id: "card", label: "Card" },
              { id: "upi", label: "UPI" },
              { id: "cod", label: "Cash on delivery" },
            ].map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => updateField("paymentMethod", item.id as CheckoutForm["paymentMethod"])}
                className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
                  form.paymentMethod === item.id
                    ? "border-forestGreen bg-forestGreen/10 text-forestGreen"
                    : "border-black/10 text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-lg font-bold text-foreground">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <p className="max-w-[70%] truncate text-foreground">
                  {item.title} x {item.quantity}
                </p>
                <p className="font-semibold text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-1 border-t border-black/10 pt-3 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span>{shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-foreground">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-4 w-full rounded-xl bg-forestGreen px-4 py-3 text-sm font-bold text-white disabled:opacity-60"
          >
            {isSubmitting
              ? "Processing..."
              : form.paymentMethod === "cod"
                ? "Place order"
                : "Pay & place order"}
          </button>
        </aside>
      </form>
    </div>
  );
}
