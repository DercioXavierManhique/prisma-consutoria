import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/lib/adminAuth';
import { db } from '@/db';
import { users } from '@/db/schema';

const ALLOWED_ROLES = new Set(['member', 'admin']);

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const guard = await requireAdmin();
    if (!guard.ok) {
      return NextResponse.json({ error: guard.error }, { status: guard.status });
    }

    const { id: rawId } = await context.params;
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
    }

    const body = await req.json();
    const role = typeof body.role === 'string' ? body.role.trim() : '';
    if (!ALLOWED_ROLES.has(role)) {
      return NextResponse.json({ error: 'Perfil inválido.' }, { status: 400 });
    }

    if (id === guard.admin.id && role !== 'admin') {
      return NextResponse.json(
        { error: 'Não pode remover a sua própria permissão de administrador.' },
        { status: 400 }
      );
    }

    const [updated] = await db
      .update(users)
      .set({ role })
      .where(eq(users.id, id))
      .returning({ id: users.id, role: users.role });

    if (!updated) {
      return NextResponse.json({ error: 'Utilizador não encontrado.' }, { status: 404 });
    }

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error('Erro ao atualizar utilizador:', error);
    return NextResponse.json(
      { error: 'Não foi possível atualizar o utilizador.' },
      { status: 500 }
    );
  }
}
