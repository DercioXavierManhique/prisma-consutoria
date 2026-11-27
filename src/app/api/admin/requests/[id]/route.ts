import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/lib/adminAuth';
import { db } from '@/db';
import { clientRequests } from '@/db/schema';

const ALLOWED_STATUSES = new Set(['novo', 'em_analise', 'contactado', 'arquivado']);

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
    const status = typeof body.status === 'string' ? body.status.trim() : '';
    if (!ALLOWED_STATUSES.has(status)) {
      return NextResponse.json({ error: 'Estado inválido.' }, { status: 400 });
    }

    const [updated] = await db
      .update(clientRequests)
      .set({ status })
      .where(eq(clientRequests.id, id))
      .returning({ id: clientRequests.id, status: clientRequests.status });

    if (!updated) {
      return NextResponse.json({ error: 'Pedido não encontrado.' }, { status: 404 });
    }

    return NextResponse.json({ request: updated });
  } catch (error) {
    console.error('Erro ao atualizar pedido:', error);
    return NextResponse.json(
      { error: 'Não foi possível atualizar o pedido.' },
      { status: 500 }
    );
  }
}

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
      .delete(clientRequests)
      .where(eq(clientRequests.id, id))
      .returning({ id: clientRequests.id });

    if (!deleted) {
      return NextResponse.json({ error: 'Pedido não encontrado.' }, { status: 404 });
    }

    return NextResponse.json({ ok: true, id: deleted.id });
  } catch (error) {
    console.error('Erro ao apagar pedido:', error);
    return NextResponse.json(
      { error: 'Não foi possível remover o pedido.' },
      { status: 500 }
    );
  }
}
