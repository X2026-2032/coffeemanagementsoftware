// src/app/api/auth/[...nextauth]/route.ts
import NextAuth, { SessionStrategy } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/db";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
          include: {
            memberships: true,
          },
        });

        if (!user) throw new Error("Usuário não encontrado");
        if (!user.verified) throw new Error("Conta não verificada");

        const senhaValida = await bcrypt.compare(credentials.password, user.password);
        if (!senhaValida) throw new Error("Senha incorreta");

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          memberships: user.memberships.map((m) => ({
            cafeId: m.cafeId,
            role: m.role,
          })),
        };
      },
    }),
  ],

  session: {
    strategy: "jwt" as SessionStrategy,
    secret: process.env.NEXTAUTH_SECRET,
  },

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.id = user.id; // salva id no token
        token.name = user.name;
        token.email = user.email;
        token.memberships = user.memberships || [];
      }
      return token;
    },

    async session({ session, token }: { session: any; token: any }) {
      session.user.id = token.id; // garante que o id vai para o front
      session.user.name = token.name;
      session.user.email = token.email;
      session.user.memberships = token.memberships || [];
      return session;
    },
  },
};

const handler = NextAuth(authOptions as any);
export { handler as GET, handler as POST };
