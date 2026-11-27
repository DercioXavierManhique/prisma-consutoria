import { NextResponse } from 'next/server';
import { desc, eq, or } from 'drizzle-orm';
import { auth } from '@/auth';
import { db } from '@/db';
import { clientDeliverables, clientRequests, users } from '@/db/schema';

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
    }

    const email = session.user.email.toLowerCase();

    const [profileRows, requestsList, deliverablesList] = await Promise.all([
      db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          role: users.role,
          createdAt: users.createdAt,
        })
        .from(users)
        .where(eq(users.email, email))
        .limit(1),
      db
        .select({
          id: clientRequests.id,
          name: clientRequests.name,
          organization: clientRequests.organization,
          email: clientRequests.email,
          interest: clientRequests.interest,
          message: clientRequests.message,
          status: clientRequests.status,
          createdAt: clientRequests.createdAt,
        })
        .from(clientRequests)
        .where(
          or(
            eq(clientRequests.userEmail, email),
            eq(clientRequests.email, email)
          )
        )
        .orderBy(desc(clientRequests.createdAt)),
      db
        .select({
          id: clientDeliverables.id,
          requestId: clientDeliverables.requestId,
          title: clientDeliverables.title,
          summary: clientDeliverables.summary,
          documentUrl: clientDeliverables.documentUrl,
          createdAt: clientDeliverables.createdAt,
        })
        .from(clientDeliverables)
        .where(eq(clientDeliverables.clientEmail, email))
        .orderBy(desc(clientDeliverables.createdAt)),
    ]);

    return NextResponse.json({
      profile: profileRows[0] ?? {
        name: session.user.name ?? 'Cliente',
        email,
        role: 'member',
      },
      requests: requestsList,
      deliverables: deliverablesList,
    });
  } catch (error) {
    console.error('Erro na área do cliente:', error);
    return NextResponse.json(
      { error: 'Não foi possível carregar os dados da sua conta.' },
      { status: 500 }
    );
  }
}
