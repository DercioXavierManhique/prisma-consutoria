import { eq } from 'drizzle-orm';
import { auth } from '@/auth';
import { db } from '@/db';
import { users } from '@/db/schema';

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.email) {
    return { ok: false as const, status: 401, error: 'Não autorizado.' };
  }

  const [currentUser] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    })
    .from(users)
    .where(eq(users.email, session.user.email))
    .limit(1);

  if (!currentUser || currentUser.role !== 'admin') {
    return { ok: false as const, status: 403, error: 'Acesso reservado a administradores.' };
  }

  return { ok: true as const, admin: currentUser };
}
