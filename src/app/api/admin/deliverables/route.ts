import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/lib/adminAuth';
import { db } from '@/db';
import { clientDeliverables, clientRequests } from '@/db/schema';

export async function POST(req: Request) {
  try {
    const guard = await requireAdmin();
    if (!guard.ok) {
      return NextResponse.json({ error: guard.error }, { status: guard.status });
    }

    const body = await req.json();
    const clientEmail =
      typeof body.clientEmail === 'string'
        ? body.clientEmail.trim().toLowerCase()
        : '';
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
    const documentUrl =
      typeof body.documentUrl === 'string' ? body.documentUrl.trim() : '';
    const rawRequestId = body.requestId;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(clientEmail) || clientEmail.length > 160) {
      return NextResponse.json(
        { error: 'Indique um email de cliente válido.' },
        { status: 400 }
      );
    }

    if (title.length < 3 || title.length > 160) {
      return NextResponse.json(
        { error: 'O título deve ter entre 3 e 160 caracteres.' },
        { status: 400 }
      );
    }

    if (summary.length < 10 || summary.length > 3000) {
      return NextResponse.json(
        { error: 'O resumo deve ter entre 10 e 3000 caracteres.' },
        { status: 400 }
      );
    }

    const isSafeUrl =
      documentUrl === '' ||
      /^https?:\/\//i.test(documentUrl) ||
      documentUrl.startsWith('/');
    if (!isSafeUrl || documentUrl.length > 500) {
      return NextResponse.json(
        { error: 'O link do documento deve começar por https://, http:// ou /.' },
        { status: 400 }
      );
    }

    let requestId: number | null = null;
    if (rawRequestId !== undefined && rawRequestId !== null && rawRequestId !== '') {
      const parsed = Number(rawRequestId);
      if (!Number.isInteger(parsed) || parsed <= 0) {
        return NextResponse.json({ error: 'Pedido associado inválido.' }, { status: 400 });
      }
      const [exists] = await db
        .select({ id: clientRequests.id })
        .from(clientRequests)
        .where(eq(clientRequests.id, parsed))
        .limit(1);
      if (!exists) {
        return NextResponse.json({ error: 'Pedido associado não encontrado.' }, { status: 404 });
      }
      requestId = parsed;
    }

    const [created] = await db
      .insert(clientDeliverables)
      .values({
        clientEmail,
        requestId,
        title,
        summary,
        documentUrl,
      })
      .returning();

    return NextResponse.json({ deliverable: created }, { status: 201 });
  } catch (error) {
    console.error('Erro ao publicar entregável:', error);
    return NextResponse.json(
      { error: 'Não foi possível publicar o relatório.' },
      { status: 500 }
    );
  }
}
