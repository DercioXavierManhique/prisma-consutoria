import { NextResponse } from 'next/server';
import { desc } from 'drizzle-orm';
import { requireAdmin } from '@/lib/adminAuth';
import { db } from '@/db';
import {
  clientDeliverables,
  clientRequests,
  discussionReplies,
  discussions,
  users,
} from '@/db/schema';

export async function GET() {
  try {
    const guard = await requireAdmin();
    if (!guard.ok) {
      return NextResponse.json({ error: guard.error }, { status: guard.status });
    }

    const [requestsList, usersList, discussionsList, repliesList, deliverablesList] =
      await Promise.all([
        db.select().from(clientRequests).orderBy(desc(clientRequests.createdAt)),
        db
          .select({
            id: users.id,
            name: users.name,
            email: users.email,
            role: users.role,
            createdAt: users.createdAt,
          })
          .from(users)
          .orderBy(desc(users.createdAt)),
        db.select().from(discussions).orderBy(desc(discussions.createdAt)),
        db.select({ discussionId: discussionReplies.discussionId }).from(discussionReplies),
        db.select().from(clientDeliverables).orderBy(desc(clientDeliverables.createdAt)),
      ]);

    const replyCounts = new Map<number, number>();
    for (const r of repliesList) {
      replyCounts.set(r.discussionId, (replyCounts.get(r.discussionId) ?? 0) + 1);
    }

    const enrichedDiscussions = discussionsList.map((d) => ({
      ...d,
      replyCount: replyCounts.get(d.id) ?? 0,
    }));

    return NextResponse.json({
      admin: guard.admin,
      requests: requestsList,
      users: usersList,
      discussions: enrichedDiscussions,
      deliverables: deliverablesList,
    });
  } catch (error) {
    console.error('Erro no painel admin:', error);
    return NextResponse.json(
      { error: 'Não foi possível carregar os dados administrativos.' },
      { status: 500 }
    );
  }
}
