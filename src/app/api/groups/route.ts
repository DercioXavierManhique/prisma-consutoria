import { NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { auth } from '@/auth';
import { db } from '@/db';
import { groupMembers } from '@/db/schema';
import { communityGroups } from '@/lib/prismaData';

const VALID_GROUP_IDS = new Set(communityGroups.map((g) => g.id));

export async function GET() {
  try {
    const session = await auth();
    const userEmail = session?.user?.email?.toLowerCase() ?? null;

    const allRows = await db
      .select({
        groupId: groupMembers.groupId,
        userEmail: groupMembers.userEmail,
      })
      .from(groupMembers);

    const counts: Record<string, number> = {};
    const joinedGroupIds: string[] = [];

    for (const row of allRows) {
      counts[row.groupId] = (counts[row.groupId] ?? 0) + 1;
      if (userEmail && row.userEmail === userEmail) {
        joinedGroupIds.push(row.groupId);
      }
    }

    return NextResponse.json({ counts, joinedGroupIds });
  } catch (error) {
    console.error('Erro ao carregar grupos:', error);
    return NextResponse.json(
      { error: 'Não foi possível carregar os grupos.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Inicie sessão para participar num grupo.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const groupId = typeof body.groupId === 'string' ? body.groupId.trim() : '';
    if (!VALID_GROUP_IDS.has(groupId)) {
      return NextResponse.json({ error: 'Grupo inválido.' }, { status: 400 });
    }

    const userEmail = session.user.email.toLowerCase();

    const [existing] = await db
      .select({ id: groupMembers.id })
      .from(groupMembers)
      .where(
        and(
          eq(groupMembers.groupId, groupId),
          eq(groupMembers.userEmail, userEmail)
        )
      )
      .limit(1);

    if (existing) {
      await db.delete(groupMembers).where(eq(groupMembers.id, existing.id));
      return NextResponse.json({ joined: false, groupId });
    }

    await db.insert(groupMembers).values({ groupId, userEmail });
    return NextResponse.json({ joined: true, groupId }, { status: 201 });
  } catch (error) {
    console.error('Erro ao atualizar adesão ao grupo:', error);
    return NextResponse.json(
      { error: 'Não foi possível atualizar a sua adesão.' },
      { status: 500 }
    );
  }
}
