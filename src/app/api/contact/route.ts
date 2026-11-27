import { NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { auth } from '@/auth';
import { db } from '@/db';
import { clientRequests, users } from '@/db/schema';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const [currentUser] = await db
      .select({ role: users.role })
      .from(users)
      .where(eq(users.email, session.user.email))
      .limit(1);

    if (currentUser?.role !== 'admin') {
      return NextResponse.json({ error: 'Acesso reservado.' }, { status: 403 });
    }

    const items = await db
      .select()
      .from(clientRequests)
      .orderBy(desc(clientRequests.createdAt));

    return NextResponse.json({ requests: items });
  } catch (error) {
    console.error('Erro ao listar pedidos:', error);
    return NextResponse.json(
      { error: 'Não foi possível carregar os pedidos.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const organization =
      typeof body.organization === 'string' ? body.organization.trim() : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const interest =
      typeof body.interest === 'string' ? body.interest.trim() : 'Consulting';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: 'Indique um nome válido (2 a 120 caracteres).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: 'Introduza um endereço de email válido.' },
        { status: 400 }
      );
    }

    if (message.length < 15 || message.length > 3000) {
      return NextResponse.json(
        { error: 'A mensagem deve ter entre 15 e 3000 caracteres.' },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(clientRequests)
      .values({
        name,
        organization: organization.slice(0, 120),
        email,
        userEmail: session?.user?.email?.toLowerCase() ?? '',
        interest: interest.slice(0, 80),
        message,
      })
      .returning({ id: clientRequests.id });

    return NextResponse.json({ id: created.id, ok: true }, { status: 201 });
  } catch (error) {
    console.error('Erro ao gravar pedido:', error);
    return NextResponse.json(
      { error: 'Não foi possível registar o seu pedido.' },
      { status: 500 }
    );
  }
}
