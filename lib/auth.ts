import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/sign-in" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const parsed = signInSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        await connectToDatabase();

        const email = parsed.data.email.toLowerCase().trim();
        const password = parsed.data.password;
        const adminEmail = process.env.AUTH_ADMIN_EMAIL?.toLowerCase().trim();
        const adminPassword = process.env.AUTH_ADMIN_PASSWORD;

        const user = await User.findOne({ email }).select("+password");

        // Reliable admin bootstrap/recovery:
        // if env admin creds are used, ensure DB admin account is created or synced.
        if (adminEmail && adminPassword && email === adminEmail && password === adminPassword) {
          const hashedPassword = await bcrypt.hash(password, 10);

          if (!user) {
            const createdUser = await User.create({
              name: "Store Admin",
              email,
              password: hashedPassword,
              role: "admin",
              isActive: true,
            });
            return {
              id: String(createdUser._id),
              email: createdUser.email,
              name: createdUser.name,
              role: "admin" as const,
            };
          }

          const hasSamePassword = user.password
            ? await bcrypt.compare(password, user.password)
            : false;

          if (!hasSamePassword || user.role !== "admin" || user.isActive === false) {
            user.password = hashedPassword;
            user.role = "admin";
            user.isActive = true;
            await user.save();
          }

          return {
            id: String(user._id),
            email: user.email,
            name: user.name,
            role: "admin" as const,
          };
        }

        if (!user || !user.password) {
          return null;
        }

        if (user.isActive === false) {
          return null;
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
          return null;
        }

        return {
          id: String(user._id),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: "customer" | "admin" }).role ?? "customer";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === "string" ? token.id : "";
        session.user.role = token.role === "admin" ? "admin" : "customer";
      }
      return session;
    },
  },
});
