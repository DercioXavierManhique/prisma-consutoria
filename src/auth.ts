import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { db } from '@/db';
import { users } from '@/db/schema';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async signIn({ user }) {
      if (user.email) {
        try {
          await db
            .insert(users)
            .values({
              name: user.name ?? 'Utilizador',
              email: user.email,
              role: 'member',
            })
            .onConflictDoNothing({ target: users.email });
        } catch (error) {
          console.error('Erro ao registar utilizador:', error);
        }
      }
      return true;
    },
  },
});
