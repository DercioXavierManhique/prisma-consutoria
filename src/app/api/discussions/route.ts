import { NextResponse } from 'next/server';
import { asc, desc } from 'drizzle-orm';
import { auth } from '@/auth';
import { db } from '@/db';
import { discussionReplies, discussions } from '@/db/schema';

export async function GET() {
  try {
    const allDiscussions = await db
      .select()
      .from(discussions)
      .orderBy(desc(discussions.createdAt));

    const allReplies = await db
      .select()
      .from(discussionReplies)
      .orderBy(asc(discussionReplies.createdAt));

    const formatted = allDiscussions.map((d) => ({
      id: String(d.id),
      topic: d.topic,
      title: d.title,
      author: d.authorName,
      role: 'Membro Prisma',
      timestamp: new Date(d.createdAt).toLocaleDateString('pt-PT'),
      excerpt: d.excerpt,
      replies: allReplies
        .filter((r) => r.discussionId === d.id)
        .map((r) => ({
          id: String(r.id),
          author: r.authorName,
          role: 'Membro Prisma',
          text: r.text,
          time: new Date(r.createdAt).toLocaleDateString('pt-PT'),
        })),
    }));

    return NextResponse.json({ discussions: formatted });
  } catch (error) {
    console.error('Erro ao carregar discussões:', error);
    return NextResponse.json(
      { error: 'Não foi possível carregar as discussões.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Inicie sessão para publicar na comunidade.' },
        { status: 401 }
      );
    }

    const authorName = session.user.name ?? 'Membro Prisma';
    const authorEmail = session.user.email;
    const body = await req.json();

    if (body.type === 'reply') {
      const discussionId = Number(body.discussionId);
      const text = typeof body.text === 'string' ? body.text.trim() : '';

      if (!Number.isInteger(discussionId) || discussionId <= 0) {
        return NextResponse.json({ error: 'Discussão inválida.' }, { status: 400 });
      }
      if (text.length < 2 || text.length > 1500) {
        return NextResponse.json(
          { error: 'O comentário deve ter entre 2 e 1500 caracteres.' },
          { status: 400 }
        );
      }

      const [reply] = await db
        .insert(discussionReplies)
        .values({ discussionId, authorName, authorEmail, text })
        .returning();

      return NextResponse.json({ reply, ok: true }, { status: 201 });
    }

    const topic = typeof body.topic === 'string' ? body.topic.trim() : 'Mercados';
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const excerpt = typeof body.excerpt === 'string' ? body.excerpt.trim() : '';

    if (title.length < 5 || title.length > 180) {
      return NextResponse.json(
        { error: 'O título deve ter entre 5 e 180 caracteres.' },
        { status: 400 }
      );
    }
    if (excerpt.length < 10 || excerpt.length > 3000) {
      return NextResponse.json(
        { error: 'O texto deve ter entre 10 e 3000 caracteres.' },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(discussions)
      .values({
        topic: topic.slice(0, 60),
        title,
        excerpt,
        authorName,
        authorEmail,
      })
      .returning();

    return NextResponse.json({ discussion: created, ok: true }, { status: 201 });
  } catch (error) {
    console.error('Erro ao publicar:', error);
    return NextResponse.json(
      { error: 'Não foi possível guardar a publicação.' },
      { status: 500 }
    );
  }
}
