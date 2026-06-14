import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // Lazy import to avoid static Prisma init during build
        const { getPrisma } = await import('@/lib/prisma');
        const prisma = getPrisma();

        const farmer = await prisma.farmer.findUnique({
          where: { email: credentials.email },
        });
        if (!farmer) return null;

        const isValid = farmer.password.startsWith('$2')
          ? await bcrypt.compare(credentials.password, farmer.password)
          : credentials.password === farmer.password;

        if (!isValid) return null;

        return {
          id: farmer.id.toString(),
          name: farmer.fullName,
          email: farmer.email,
          province: farmer.province,
          city: farmer.city ?? '',
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.province = (user as any).province;
        token.city = (user as any).city;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).id = token.id as string;
        (session.user as any).province = token.province;
        (session.user as any).city = token.city;
      }
      return session;
    },
  },
};
