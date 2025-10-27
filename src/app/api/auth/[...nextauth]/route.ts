import NextAuth, { NextAuthConfig, type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Adapter } from "next-auth/adapters";

// Extender el tipo de sesión por defecto
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role?: string;
    } & DefaultSession["user"];
  }

  interface User {
    role?: string;
  }
}

// Configuración de autenticación
const authConfig: NextAuthConfig = {
  adapter: PrismaAdapter(prisma) as Adapter,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "ejemplo@correo.com",
        },
        password: {
          label: "Contraseña", 
          type: "password",
        },
      },
      async authorize(credentials): Promise<{ id: string; email: string; name?: string; role?: string } | null> {
        try {
          // Validar que las credenciales existan
          if (!credentials?.email || !credentials?.password) {
            throw new Error("Email y contraseña son requeridos");
          }

          const email = credentials.email as string;
          const password = credentials.password as string;

          // Buscar usuario en la base de datos
          const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase().trim() },
          });

          // Verificar si el usuario existe y tiene contraseña
          if (!user || !user.password) {
            throw new Error("Credenciales inválidas");
          }

          // Verificar contraseña
          const isPasswordValid = await bcrypt.compare(password, user.password);

          if (!isPasswordValid) {
            throw new Error("Credenciales inválidas");
          }

          // Retornar usuario sin información sensible
          return {
            id: user.id,
            email: user.email,
            name: user.name || undefined,
            role: user.role || undefined,
          };
        } catch (error) {
          console.error("Error en autenticación:", error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 días
  },
  callbacks: {
    async jwt({ token, user, account }) {
      // Agregar role al token cuando el usuario inicia sesión
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      // Agregar información del token a la sesión
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Redirigir al dashboard después del login
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    },
  },
  pages: {
    signIn: "/auth/signin",
    //signUp: "/auth/signup",
    error: "/auth/error",
  },
  debug: process.env.NODE_ENV === "development",
};

// Extender tipos de JWT (FUERA de la configuración)
import "next-auth/jwt";

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    id?: string;
  }
}

// Crear los handlers
const { handlers, auth, signIn, signOut } = NextAuth(authConfig);

// Exportar los métodos HTTP requeridos por Next.js App Router
export const GET = handlers.GET;
export const POST = handlers.POST;

// Exportar también auth, signIn y signOut para usar en otras partes
export { auth, signIn, signOut };