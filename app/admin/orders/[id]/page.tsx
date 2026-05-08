import Image from "next/image";
import Link from "next/link";
import { Types } from "mongoose";
import { notFound, redirect } from "next/navigation";
import { connectToDatabase } from "@/lib/db";
import { getServerAuthUser } from "@/lib/server-auth";
import { Order } from "@/models/Order";

type Params = { params: Promise<{ id: string }> };

type OrderLineItem = {
  productId: string;
  title: string;
  image: string;
  quantity: number;
  price: number;
};

export default async function AdminOrderDetailsPage({ params }: Params) {
  const user = await getServerAuthUser();
  if (!user) redirect("/sign-in");
  if (user.role !== "admin") redirect("/");

  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) notFound();

  await connectToDatabase();
  const order = await Order.findById(id).lean();
  if (!order) notFound();

  return (
    <div className="section-shell py-10">
      <Link href="/admin" className="text-sm font-bold text-forestGreen">
        ← Back to admin
      </Link>
      <section className="mt-4 rounded-2xl border border-black/10 bg-white p-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">
          Order #{String(order._id).slice(-6).toUpperCase()}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {order.status} • {order.paymentStatus} • {order.paymentMethod ?? "online"}
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-lg font-bold text-foreground">Products</h2>
            <div className="mt-3 space-y-3">
              {(order.products as OrderLineItem[]).map((item) => (
                <article key={`${item.productId}-${item.title}`} className="flex items-center gap-3 rounded-xl border border-black/10 p-3">
                  <div className="relative size-16 overflow-hidden rounded-xl">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs text-muted">
                      Qty {item.quantity} • ${item.price.toFixed(2)} each
                    </p>
                  </div>
                  <p className="font-bold text-foreground">${(item.quantity * item.price).toFixed(2)}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="rounded-xl border border-black/10 p-4">
            <h2 className="text-lg font-bold text-foreground">Shipping Address</h2>
            <div className="mt-3 text-sm text-muted">
              <p className="font-semibold text-foreground">{order.address.fullName}</p>
              <p>{order.address.line1}</p>
              {order.address.line2 ? <p>{order.address.line2}</p> : null}
              <p>
                {order.address.city}, {order.address.state} {order.address.postalCode}
              </p>
              <p>{order.address.country}</p>
              <p className="mt-1">Phone: {order.address.phone}</p>
            </div>
            <div className="mt-4 border-t border-black/10 pt-3">
              <p className="text-sm text-muted">Total</p>
              <p className="text-2xl font-black text-foreground">${order.totalPrice.toFixed(2)}</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
