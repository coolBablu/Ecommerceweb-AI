"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BadgeCheck, Eye, EyeOff, Mail, Shield, UserRound } from "lucide-react";
import { useAuth } from "@/components/providers/session-provider";
import { buildApiUrl } from "@/lib/api-client";

export default function SignUpPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);
    try {
      const response = await fetch(buildApiUrl("/api/auth/register"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) {
        setMessage(data.message ?? "Could not create account.");
        return;
      }

      await login(email, password);
      router.push("/");
      router.refresh();
    } catch {
      setMessage("Something went wrong while creating account.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="section-shell py-10">
      <div className="grid overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xl shadow-black/5 lg:grid-cols-2">
        <div className="p-6 sm:p-8">
          <h1 className="text-2xl font-black text-foreground">Create account</h1>
          <p className="mt-2 text-sm text-muted">
            Create your customer account to shop, place orders, and track activity.
          </p>
          <form className="mt-6 space-y-3" onSubmit={onSubmit}>
            <div className="flex items-center gap-2 rounded-xl border border-black/15 px-3">
              <UserRound className="size-4 text-forestGreen" />
              <input
                className="h-11 w-full bg-transparent outline-none"
                placeholder="Full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-black/15 px-3">
              <Mail className="size-4 text-forestGreen" />
              <input
                className="h-11 w-full bg-transparent outline-none"
                placeholder="Email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-black/15 px-3">
              <Shield className="size-4 text-forestGreen" />
              <input
                className="h-11 w-full bg-transparent outline-none"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-muted transition hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {message ? <p className="text-sm text-forestGreen">{message}</p> : null}
            <button
              disabled={isSubmitting}
              className="w-full rounded-xl bg-forestGreen px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Creating..." : "Create account"}
            </button>
          </form>
          <p className="mt-4 text-sm text-muted">
            Already have an account?{" "}
            <Link href="/sign-in" className="font-semibold text-forestGreen">
              Sign in
            </Link>
          </p>
          <p className="mt-2 text-xs text-muted">
            Admin accounts are not created from signup. Admin can login only.
          </p>
        </div>
        <div className="relative min-h-[320px] p-8 text-white">
          <Image
            src="https://images.pexels.com/photos/4473611/pexels-photo-4473611.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Kid with colorful shopping bags"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/75 via-forestGreen/65 to-black/40" />
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/35 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              <BadgeCheck className="size-3.5" />
              Build your profile
            </p>
            <h2 className="mt-5 text-3xl font-black">Start your premium shopping experience</h2>
            <p className="mt-3 max-w-sm text-sm text-white/90">
              Discover thoughtfully curated products, save favorites, and checkout with confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
