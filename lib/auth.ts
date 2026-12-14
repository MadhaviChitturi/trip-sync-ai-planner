import { NextAuthOptions, getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import prisma from "@/lib/prisma";
import { canUsePrisma } from "@/lib/db/trip-repository";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Voyager Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "voyager@travelcompass.ai" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email) {
          return null;
        }

        const email = credentials.email.toLowerCase().trim();

        // 1. Try checking Prisma DB if available and reachable
        const prismaAvailable = await canUsePrisma();
        if (prismaAvailable) {
          try {
            let user = await prisma.user.findUnique({
              where: { email },
            });

            if (!user) {
              // Create default voyager user
              user = await prisma.user.create({
                data: {
                  email,
                  name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
                },
              });
            }

            return {
              id: user.id,
              name: user.name || "Voyager Member",
              email: user.email,
              image: user.image || null,
            };
          } catch (dbErr) {
            console.warn("Database user lookup failed, falling back to session user:", dbErr);
          }
        }

        // 2. High-resilience demo / guest authentication mode
        const defaultName = email.includes("@")
          ? email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
          : "Alexandre Moreau";

        return {
          id: `usr_${Buffer.from(email).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 12) || "voyager"}`,
          name: defaultName,
          email: email,
          image: null,
        };
      },
    }),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          }),
        ]
      : []),
    ...(process.env.GITHUB_ID && process.env.GITHUB_SECRET
      ? [
          GithubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
          }),
        ]
      : []),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user && token?.id) {
        (session.user as { id?: string }).id = token.id as string;
      }
      return session;
    },
  },
  // Never ship a hard-coded fallback: anyone reading the repo could forge sessions.
  // Set NEXTAUTH_SECRET (or AUTH_SECRET) in Vercel → Project → Settings → Environment Variables.
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
};

/**
 * Server-side helper to retrieve the active user session
 */
export async function getAuthSession() {
  return await getServerSession(authOptions);
}

/**
 * Server-side helper to get current authenticated user or null
 */
export async function getCurrentUser() {
  const session = await getAuthSession();
  return session?.user as { id: string; name?: string | null; email?: string | null; image?: string | null } | undefined;
}
