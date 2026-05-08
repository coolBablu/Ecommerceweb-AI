"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, KeyRound, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "@/components/providers/session-provider";

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const user = await login(email, password);
      const safeCallbackUrl =
        callbackUrl && callbackUrl !== "/sign-in" ? callbackUrl : undefined;
      const targetUrl = safeCallbackUrl || (user.role === "admin" ? "/admin" : "/");
      router.push(targetUrl);
      router.refresh();
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Login failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="section-shell py-10">
      <div className="grid overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xl shadow-black/5 lg:grid-cols-2">
        <div className="relative min-h-[320px] p-8 text-white">
          <Image
            src="https://images.pexels.com/photos/5088188/pexels-photo-5088188.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Happy children shopping"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-forestGreen/80 via-emerald-700/70 to-black/40" />
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="size-3.5" />
              Secure account access
            </p>
            <h1 className="mt-5 text-3xl font-black sm:text-4xl">Welcome back to KiddyNest</h1>
            <p className="mt-3 max-w-sm text-sm text-white/90">
              Sign in to continue shopping or manage your admin dashboard based on your role.
            </p>
            <div className="mt-8 flex items-center gap-2 text-sm text-white/90">
              <ShieldCheck className="size-4" />
              Protected with role-based authentication
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-foreground">Sign in</h2>
          <p className="mt-2 text-sm text-muted">
            Customers can sign up and login. Admins can login only (no public signup).
          </p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <label className="block space-y-1">
              <span className="text-sm font-medium text-foreground">Email</span>
              <div className="flex items-center gap-2 rounded-xl border border-black/15 px-3">
                <Mail className="size-4 text-forestGreen" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-11 w-full bg-transparent outline-none"
                />
              </div>
            </label>

            <label className="block space-y-1">
              <span className="text-sm font-medium text-foreground">Password</span>
              <div className="flex items-center gap-2 rounded-xl border border-black/15 px-3">
                <KeyRound className="size-4 text-forestGreen" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-11 w-full bg-transparent outline-none"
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
            </label>

            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-forestGreen px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="mt-4 text-sm text-muted">
            New customer?{" "}
            <Link href="/sign-up" className="font-semibold text-forestGreen">
              Create account
            </Link>
          </p>
          <div className="mt-5 rounded-xl border border-forestGreen/20 bg-forestGreen/5 p-3">
            <p className="text-xs font-bold uppercase tracking-wide text-forestGreen">
              Admin login (local)
            </p>
            <p className="mt-1 text-sm text-foreground">
              Email: <span className="font-semibold">admin@kiddynest.local</span>
            </p>
            <p className="text-sm text-foreground">
              Password: <span className="font-semibold">Admin@12345Secure</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
