"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Boxes,
  CircleDollarSign,
  ClipboardList,
  LayoutDashboard,
  MessageSquareQuote,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Truck,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { buildApiUrl, getApiHeaders } from "@/lib/api-client";

type Product = {
  _id: string;
  title: string;
  description?: string;
  category: string;
  price: number;
  stock: number;
  ratings?: number;
  images: string[];
};

type Testimonial = {
  _id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

type Order = {
  _id: string;
  totalPrice: number;
  paymentStatus: string;
  status: string;
  paymentMethod?: string;
  createdAt: string;
};

type User = {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  isActive: boolean;
  createdAt: string;
};

const defaultProductForm = {
  title: "",
  description: "",
  category: "",
  price: "",
  stock: "",
  image: "",
  ratings: "4.5",
};

const defaultTestimonialForm = {
  name: "",
  role: "",
  quote: "",
  rating: "5",
  avatar: "",
};

type AdminDashboardProps = {
  email: string;
  initialProducts: Product[];
  initialTestimonials: Testimonial[];
  initialOrders: Order[];
  initialUsers: User[];
};

export function AdminDashboard({
  email,
  initialProducts,
  initialTestimonials,
  initialOrders,
  initialUsers,
}: AdminDashboardProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [resetPasswords, setResetPasswords] = useState<Record<string, string>>({});
  const [productForm, setProductForm] = useState(defaultProductForm);
  const [testimonialForm, setTestimonialForm] = useState(defaultTestimonialForm);
  const [editProductForm, setEditProductForm] = useState<(typeof defaultProductForm & { _id: string }) | null>(null);
  const [editTestimonialForm, setEditTestimonialForm] = useState<(typeof defaultTestimonialForm & { _id: string }) | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  async function loadData() {
    try {
      const [productsRes, testimonialsRes, ordersRes, usersRes] = await Promise.all([
        fetch(buildApiUrl("/api/products?limit=50"), {
          cache: "no-store",
          headers: getApiHeaders(),
        }),
        fetch(buildApiUrl("/api/testimonials"), { cache: "no-store" }),
        fetch(buildApiUrl("/api/orders"), { cache: "no-store", headers: getApiHeaders() }),
        fetch(buildApiUrl("/api/users"), { cache: "no-store", headers: getApiHeaders() }),
      ]);

      if (productsRes.ok) {
        const productsData = (await productsRes.json()) as { data: Product[] };
        setProducts(productsData.data ?? []);
      }

      if (testimonialsRes.ok) {
        setTestimonials((await testimonialsRes.json()) as Testimonial[]);
      }

      if (ordersRes.ok) {
        setOrders((await ordersRes.json()) as Order[]);
      }

      if (usersRes.ok) {
        const usersData = (await usersRes.json()) as { data?: User[] };
        setUsers(usersData.data ?? []);
      }
    } catch {
      setMessage("Unable to load admin data.");
    }
  }

  async function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch(buildApiUrl("/api/products"), {
        method: "POST",
        headers: getApiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          title: productForm.title,
          description: productForm.description,
          category: productForm.category,
          price: Number(productForm.price),
          stock: Number(productForm.stock),
          images: [productForm.image],
          ratings: Number(productForm.ratings),
        }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { message?: string };
        throw new Error(data.message ?? "Failed to create product.");
      }
      setProductForm(defaultProductForm);
      setMessage("Product created.");
      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to create product.");
    } finally {
      setLoading(false);
    }
  }

  async function removeProduct(id: string) {
    setMessage("");
    const response = await fetch(buildApiUrl(`/api/products/${id}`), {
      method: "DELETE",
      headers: getApiHeaders(),
    });
    if (!response.ok) {
      setMessage("Failed to remove product.");
      return;
    }
    setMessage("Product removed.");
    await loadData();
  }

  async function saveEditedProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editProductForm) return;
    const response = await fetch(buildApiUrl(`/api/products/${editProductForm._id}`), {
      method: "PUT",
      headers: getApiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        title: editProductForm.title,
        description: editProductForm.description,
        category: editProductForm.category,
        price: Number(editProductForm.price),
        stock: Number(editProductForm.stock),
        images: [editProductForm.image],
        ratings: Number(editProductForm.ratings),
      }),
    });

    if (!response.ok) {
      setMessage("Failed to update product.");
      return;
    }
    setMessage("Product updated.");
    setEditProductForm(null);
    await loadData();
  }

  async function addTestimonial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch(buildApiUrl("/api/testimonials"), {
        method: "POST",
        headers: getApiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          name: testimonialForm.name,
          role: testimonialForm.role,
          quote: testimonialForm.quote,
          rating: Number(testimonialForm.rating),
          avatar: testimonialForm.avatar,
        }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { message?: string };
        throw new Error(data.message ?? "Failed to create testimonial.");
      }
      setTestimonialForm(defaultTestimonialForm);
      setMessage("Testimonial created.");
      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to create testimonial.");
    } finally {
      setLoading(false);
    }
  }

  async function saveEditedTestimonial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editTestimonialForm) return;
    const response = await fetch(buildApiUrl(`/api/testimonials/${editTestimonialForm._id}`), {
      method: "PUT",
      headers: getApiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        name: editTestimonialForm.name,
        role: editTestimonialForm.role,
        quote: editTestimonialForm.quote,
        rating: Number(editTestimonialForm.rating),
        avatar: editTestimonialForm.avatar,
      }),
    });

    if (!response.ok) {
      setMessage("Failed to update testimonial.");
      return;
    }
    setMessage("Testimonial updated.");
    setEditTestimonialForm(null);
    await loadData();
  }

  async function updateOrderStatus(orderId: string, status: string, paymentStatus: string) {
    const response = await fetch(buildApiUrl(`/api/orders/${orderId}`), {
      method: "PUT",
      headers: getApiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ status, paymentStatus }),
    });
    if (!response.ok) {
      setMessage("Failed to update order.");
      return;
    }
    setMessage("Order updated.");
    await loadData();
  }

  async function updateUserControl(userId: string, role: User["role"], isActive: boolean) {
    const newPassword = resetPasswords[userId]?.trim();
    const response = await fetch(buildApiUrl(`/api/users/${userId}`), {
      method: "PUT",
      headers: getApiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        role,
        isActive,
        ...(newPassword ? { newPassword } : {}),
      }),
    });
    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setMessage(data.message ?? "Failed to update user.");
      return;
    }
    setMessage("User updated.");
    setResetPasswords((prev) => ({ ...prev, [userId]: "" }));
    await loadData();
  }

  const filteredProducts = products.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()),
  );
  const filteredOrders = orders.filter(
    (item) =>
      item.status.toLowerCase().includes(query.toLowerCase()) ||
      item.paymentStatus.toLowerCase().includes(query.toLowerCase()) ||
      item._id.toLowerCase().includes(query.toLowerCase()),
  );

  const totalSales = orders.reduce((sum, order) => sum + order.totalPrice, 0);
  const pendingOrders = orders.filter((order) => order.status === "pending").length;
  const activeUsers = users.filter((user) => user.isActive).length;
  const lowStockCount = products.filter((product) => product.stock <= 10).length;
  const fulfillmentItems = [
    { label: "Delivered", value: orders.filter((item) => item.status === "delivered").length },
    { label: "Shipped", value: orders.filter((item) => item.status === "shipped").length },
    { label: "Processing", value: orders.filter((item) => item.status === "processing").length },
    { label: "Pending", value: orders.filter((item) => item.status === "pending").length },
  ];
  const fulfillmentMax = Math.max(1, ...fulfillmentItems.map((item) => item.value));
  const revenueBars = [30, 48, 36, 54, 42, 60, 52, 45, 57, 49, 62, 55];
  const primaryStats = [
    {
      label: "Total Sales",
      value: `$${totalSales.toFixed(2)}`,
      hint: "+12.4%",
      icon: CircleDollarSign,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Total Orders",
      value: String(orders.length),
      hint: `${pendingOrders} pending`,
      icon: ShoppingCart,
      tone: "bg-blue-50 text-blue-700",
    },
    {
      label: "Total Customers",
      value: String(users.length),
      hint: `${activeUsers} active`,
      icon: Users,
      tone: "bg-violet-50 text-violet-700",
    },
    {
      label: "Low Stock Alerts",
      value: String(lowStockCount),
      hint: "Needs restock",
      icon: Boxes,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Products",
      value: String(products.length),
      hint: "Catalog size",
      icon: Package,
      tone: "bg-cyan-50 text-cyan-700",
    },
    {
      label: "Testimonials",
      value: String(testimonials.length),
      hint: "Social proof",
      icon: MessageSquareQuote,
      tone: "bg-pink-50 text-pink-700",
    },
    {
      label: "Fulfillment Score",
      value: `${orders.length ? Math.round((fulfillmentItems[0].value / orders.length) * 100) : 0}%`,
      hint: "Delivered ratio",
      icon: Truck,
      tone: "bg-lime-50 text-lime-700",
    },
    {
      label: "Admin Controls",
      value: "Active",
      hint: "RBAC enabled",
      icon: UserCog,
      tone: "bg-slate-100 text-slate-700",
    },
  ];

  const sidebarItems = [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Manage Product", icon: Package },
    { label: "Orders", icon: ClipboardList },
    { label: "Customers", icon: Users },
    { label: "Reports", icon: BarChart3 },
    { label: "Settings", icon: Settings },
  ];

  return (
    <div className="section-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="rounded-2xl border border-black/10 bg-white p-4">
          <p className="font-display text-2xl font-black text-foreground">KiddyNest</p>
          <p className="mt-1 text-xs text-muted">Admin Control Panel</p>
          <nav className="mt-5 space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                  item.active
                    ? "bg-forestGreen/10 text-forestGreen"
                    : "text-muted hover:bg-black/[0.03]"
                }`}
              >
                <item.icon className="size-4" />
                {item.label}
              </button>
            ))}
          </nav>
          <Link
            href="/admin/users"
            className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-black/15 px-3 py-2 text-sm text-foreground"
          >
            Open full user management
          </Link>
        </aside>

        <main className="space-y-5">
          <section className="rounded-2xl border border-black/10 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="font-display text-3xl font-black text-foreground">
                  Dashboard
                </h1>
                <p className="mt-1 text-sm text-muted">Signed in as {email}</p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-sm">
                <Search className="size-4 text-muted" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products/orders..."
                  className="w-52 bg-transparent outline-none"
                />
              </div>
            </div>
            {message ? (
              <p className="mt-3 rounded-lg bg-forestGreen/10 px-3 py-2 text-sm text-forestGreen">
                {message}
              </p>
            ) : null}
          </section>

          <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {primaryStats.map((stat) => (
              <article
                key={stat.label}
                className="rounded-2xl border border-black/10 bg-white p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted">{stat.label}</p>
                    <p className="mt-1 text-2xl font-black text-foreground">{stat.value}</p>
                  </div>
                  <div className={`rounded-lg p-2 ${stat.tone}`}>
                    <stat.icon className="size-4" />
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted">{stat.hint}</p>
              </article>
            ))}
          </section>

          <section className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
            <article className="rounded-2xl border border-black/10 bg-white p-4">
              <h3 className="text-lg font-black text-foreground">Revenue Overview</h3>
              <p className="text-xs text-muted">+13% this year</p>
              <div className="mt-4 grid h-48 grid-cols-12 items-end gap-2">
                {revenueBars.map((height, index) => (
                  <div key={index} className="rounded-t-lg bg-forestGreen/20">
                    <div
                      className="w-full rounded-t-lg bg-forestGreen"
                      style={{ height: `${height * 2}px` }}
                    />
                  </div>
                ))}
              </div>
            </article>
            <article className="rounded-2xl border border-black/10 bg-white p-4">
              <h3 className="text-lg font-black text-foreground">Order Fulfillment</h3>
              <div className="mt-4 space-y-3">
                {fulfillmentItems.map((item) => {
                  const width = (item.value / fulfillmentMax) * 100;
                  return (
                    <div key={item.label}>
                      <div className="mb-1 flex items-center justify-between text-xs text-muted">
                        <span>{item.label}</span>
                        <span>{item.value}</span>
                      </div>
                      <div className="h-2 rounded-full bg-black/[0.06]">
                        <div
                          className="h-full rounded-full bg-forestGreen"
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-4">
            <h3 className="text-lg font-black text-foreground">Recent Orders</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-2 py-2">Order ID</th>
                    <th className="px-2 py-2">Amount</th>
                    <th className="px-2 py-2">Status</th>
                    <th className="px-2 py-2">Payment</th>
                    <th className="px-2 py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.slice(0, 8).map((order) => (
                    <tr key={order._id} className="border-t border-black/5">
                      <td className="px-2 py-2">#{order._id.slice(-6).toUpperCase()}</td>
                      <td className="px-2 py-2">${order.totalPrice.toFixed(2)}</td>
                      <td className="px-2 py-2">
                        <select
                          defaultValue={order.status}
                          onChange={(event) =>
                            updateOrderStatus(
                              order._id,
                              event.target.value,
                              order.paymentStatus,
                            )
                          }
                          className="rounded-lg border border-black/10 px-2 py-1 text-xs"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-2 py-2">
                        <select
                          defaultValue={order.paymentStatus}
                          onChange={(event) =>
                            updateOrderStatus(order._id, order.status, event.target.value)
                          }
                          className="rounded-lg border border-black/10 px-2 py-1 text-xs"
                        >
                          <option value="pending">Payment pending</option>
                          <option value="paid">Paid</option>
                          <option value="failed">Failed</option>
                          <option value="refunded">Refunded</option>
                        </select>
                      </td>
                      <td className="px-2 py-2">
                        <Link
                          href={`/admin/orders/${order._id}`}
                          className="rounded-full bg-forestGreen px-3 py-1 text-xs text-white"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-4 xl:grid-cols-2">
            <article className="rounded-2xl border border-black/10 bg-white p-4">
              <h3 className="text-lg font-black text-foreground">Product Management</h3>
              <form onSubmit={addProduct} className="mt-3 grid gap-2">
                <input
                  required
                  placeholder="Title"
                  value={productForm.title}
                  onChange={(event) =>
                    setProductForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <textarea
                  required
                  placeholder="Description"
                  value={productForm.description}
                  onChange={(event) =>
                    setProductForm((prev) => ({ ...prev, description: event.target.value }))
                  }
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    placeholder="Category"
                    value={productForm.category}
                    onChange={(event) =>
                      setProductForm((prev) => ({ ...prev, category: event.target.value }))
                    }
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Price"
                    value={productForm.price}
                    onChange={(event) =>
                      setProductForm((prev) => ({ ...prev, price: event.target.value }))
                    }
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    type="number"
                    min="0"
                    placeholder="Stock"
                    value={productForm.stock}
                    onChange={(event) =>
                      setProductForm((prev) => ({ ...prev, stock: event.target.value }))
                    }
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    placeholder="Ratings"
                    value={productForm.ratings}
                    onChange={(event) =>
                      setProductForm((prev) => ({ ...prev, ratings: event.target.value }))
                    }
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  placeholder="Image URL"
                  value={productForm.image}
                  onChange={(event) =>
                    setProductForm((prev) => ({ ...prev, image: event.target.value }))
                  }
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <button
                  disabled={loading}
                  className="rounded-xl bg-forestGreen px-4 py-2 text-sm text-white"
                >
                  {loading ? "Saving..." : "Add Product"}
                </button>
              </form>

              <div className="mt-4 space-y-2">
                {filteredProducts.slice(0, 5).map((product) => (
                  <div
                    key={product._id}
                    className="flex items-center justify-between rounded-xl border border-black/10 p-2 text-sm"
                  >
                    <div>
                      <p className="text-foreground">{product.title}</p>
                      <p className="text-xs text-muted">
                        {product.category} • ${product.price} • stock {product.stock}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => removeProduct(product._id)}
                        className="rounded-lg border border-red-200 px-2 py-1 text-xs text-red-600"
                      >
                        Remove
                      </button>
                      <button
                        onClick={() =>
                          setEditProductForm({
                            _id: product._id,
                            title: product.title,
                            description: product.description ?? "",
                            category: product.category,
                            price: String(product.price),
                            stock: String(product.stock),
                            image: product.images?.[0] ?? "",
                            ratings: String(product.ratings ?? 4.5),
                          })
                        }
                        className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-black/10 bg-white p-4">
              <h3 className="text-lg font-black text-foreground">
                Testimonial & User Controls
              </h3>
              <form onSubmit={addTestimonial} className="mt-3 grid gap-2">
                <input
                  required
                  placeholder="Customer name"
                  value={testimonialForm.name}
                  onChange={(event) =>
                    setTestimonialForm((prev) => ({ ...prev, name: event.target.value }))
                  }
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Role"
                  value={testimonialForm.role}
                  onChange={(event) =>
                    setTestimonialForm((prev) => ({ ...prev, role: event.target.value }))
                  }
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <textarea
                  required
                  placeholder="Quote"
                  value={testimonialForm.quote}
                  onChange={(event) =>
                    setTestimonialForm((prev) => ({ ...prev, quote: event.target.value }))
                  }
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="number"
                    min="1"
                    max="5"
                    step="1"
                    placeholder="Rating"
                    value={testimonialForm.rating}
                    onChange={(event) =>
                      setTestimonialForm((prev) => ({ ...prev, rating: event.target.value }))
                    }
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Avatar URL"
                    value={testimonialForm.avatar}
                    onChange={(event) =>
                      setTestimonialForm((prev) => ({ ...prev, avatar: event.target.value }))
                    }
                    className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  disabled={loading}
                  className="rounded-xl bg-forestGreen px-4 py-2 text-sm text-white"
                >
                  {loading ? "Saving..." : "Add Testimonial"}
                </button>
              </form>

              <div className="mt-4 space-y-2">
                {users.slice(0, 4).map((user) => (
                  <div
                    key={user._id}
                    className="rounded-xl border border-black/10 p-2 text-xs"
                  >
                    <p className="text-sm text-foreground">{user.name}</p>
                    <p className="text-muted">{user.email}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <select
                        defaultValue={user.role}
                        onChange={(event) => {
                          const nextRole = event.target.value as User["role"];
                          setUsers((prev) =>
                            prev.map((item) =>
                              item._id === user._id ? { ...item, role: nextRole } : item,
                            ),
                          );
                        }}
                        className="rounded-lg border border-black/10 px-2 py-1"
                      >
                        <option value="customer">Customer</option>
                        <option value="admin">Admin</option>
                      </select>
                      <select
                        defaultValue={user.isActive ? "active" : "inactive"}
                        onChange={(event) => {
                          const nextActive = event.target.value === "active";
                          setUsers((prev) =>
                            prev.map((item) =>
                              item._id === user._id ? { ...item, isActive: nextActive } : item,
                            ),
                          );
                        }}
                        className="rounded-lg border border-black/10 px-2 py-1"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                      <input
                        type="password"
                        minLength={8}
                        placeholder="New password"
                        value={resetPasswords[user._id] ?? ""}
                        onChange={(event) =>
                          setResetPasswords((prev) => ({
                            ...prev,
                            [user._id]: event.target.value,
                          }))
                        }
                        className="rounded-lg border border-black/10 px-2 py-1"
                      />
                      <button
                        onClick={() => updateUserControl(user._id, user.role, user.isActive)}
                        className="rounded-lg bg-foreground px-2 py-1 text-white"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </main>
      </div>

      {editProductForm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Edit Product</h3>
              <button onClick={() => setEditProductForm(null)} className="rounded-full p-1 hover:bg-black/5">
                <X className="size-4" />
              </button>
            </div>
            <form onSubmit={saveEditedProduct} className="grid gap-3">
              <input required value={editProductForm.title} onChange={(e) => setEditProductForm((prev) => (prev ? { ...prev, title: e.target.value } : prev))} placeholder="Title" className="rounded-xl border border-black/15 px-3 py-2" />
              <textarea required value={editProductForm.description} onChange={(e) => setEditProductForm((prev) => (prev ? { ...prev, description: e.target.value } : prev))} placeholder="Description" className="rounded-xl border border-black/15 px-3 py-2" />
              <div className="grid gap-3 sm:grid-cols-2">
                <input required value={editProductForm.category} onChange={(e) => setEditProductForm((prev) => (prev ? { ...prev, category: e.target.value } : prev))} placeholder="Category" className="rounded-xl border border-black/15 px-3 py-2" />
                <input required type="number" min="0" step="0.01" value={editProductForm.price} onChange={(e) => setEditProductForm((prev) => (prev ? { ...prev, price: e.target.value } : prev))} placeholder="Price" className="rounded-xl border border-black/15 px-3 py-2" />
                <input required type="number" min="0" value={editProductForm.stock} onChange={(e) => setEditProductForm((prev) => (prev ? { ...prev, stock: e.target.value } : prev))} placeholder="Stock" className="rounded-xl border border-black/15 px-3 py-2" />
                <input required type="number" min="0" max="5" step="0.1" value={editProductForm.ratings} onChange={(e) => setEditProductForm((prev) => (prev ? { ...prev, ratings: e.target.value } : prev))} placeholder="Ratings" className="rounded-xl border border-black/15 px-3 py-2" />
              </div>
              <input required value={editProductForm.image} onChange={(e) => setEditProductForm((prev) => (prev ? { ...prev, image: e.target.value } : prev))} placeholder="Image URL" className="rounded-xl border border-black/15 px-3 py-2" />
              <button className="rounded-xl bg-forestGreen px-4 py-2 text-sm font-bold text-white">Save Product</button>
            </form>
          </div>
        </div>
      ) : null}

      {editTestimonialForm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Edit Testimonial</h3>
              <button onClick={() => setEditTestimonialForm(null)} className="rounded-full p-1 hover:bg-black/5">
                <X className="size-4" />
              </button>
            </div>
            <form onSubmit={saveEditedTestimonial} className="grid gap-3">
              <input required value={editTestimonialForm.name} onChange={(e) => setEditTestimonialForm((prev) => (prev ? { ...prev, name: e.target.value } : prev))} placeholder="Name" className="rounded-xl border border-black/15 px-3 py-2" />
              <input required value={editTestimonialForm.role} onChange={(e) => setEditTestimonialForm((prev) => (prev ? { ...prev, role: e.target.value } : prev))} placeholder="Role" className="rounded-xl border border-black/15 px-3 py-2" />
              <textarea required value={editTestimonialForm.quote} onChange={(e) => setEditTestimonialForm((prev) => (prev ? { ...prev, quote: e.target.value } : prev))} placeholder="Quote" className="rounded-xl border border-black/15 px-3 py-2" />
              <div className="grid gap-3 sm:grid-cols-2">
                <input required type="number" min="1" max="5" value={editTestimonialForm.rating} onChange={(e) => setEditTestimonialForm((prev) => (prev ? { ...prev, rating: e.target.value } : prev))} placeholder="Rating" className="rounded-xl border border-black/15 px-3 py-2" />
                <input required value={editTestimonialForm.avatar} onChange={(e) => setEditTestimonialForm((prev) => (prev ? { ...prev, avatar: e.target.value } : prev))} placeholder="Avatar URL" className="rounded-xl border border-black/15 px-3 py-2" />
              </div>
              <button className="rounded-xl bg-forestGreen px-4 py-2 text-sm font-bold text-white">Save Testimonial</button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
