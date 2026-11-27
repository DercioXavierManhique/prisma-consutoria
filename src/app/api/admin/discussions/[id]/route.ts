import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/lib/adminAuth';
import { db } from '@/db';
import { discussions } from '@/db/schema';

export async function DELETE(
  _req: Request,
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

    const [deleted] = await db
      .delete(discussions)
      .where(eq(discussions.id, id))
      .returning({ id: discussions.id });

    if (!deleted) {
      return NextResponse.json({ error: 'Discussão não encontrada.' }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id: deleted.id });
  } catch (error) {
    console.error('Erro ao apagar discussão:', error);
    return NextResponse.json(
      { error: 'Não foi possível remover a discussão.' },
      { status: 500 }
    );
  }
}
