'use client';

import { FormEvent, Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  BookOpen,
  Code2,
  Lock,
  MessagesSquare,
  Plus,
  Send,
  UsersRound,
} from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import {
  communityGroups,
  DiscussionThread,
  labSnippets,
  researchCatalog,
} from '@/lib/prismaData';

type CommunityTab = 'discussions' | 'groups' | 'knowledge' | 'lab';

const tabItems: { id: CommunityTab; label: string }[] = [
  { id: 'discussions', label: 'Discussões' },
  { id: 'groups', label: 'Grupos' },
  { id: 'knowledge', label: 'Conhecimento' },
  { id: 'lab', label: 'Prisma Lab' },
];

const topicOptions = ['Mercados', 'Economia', 'Métodos Quantitativos', 'R & Python'] as const;

function CommunityContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();
  const isAuthenticated = status === 'authenticated';

  const tabParam = searchParams.get('tab') as CommunityTab | null;
  const validTab: CommunityTab =
    tabParam && tabItems.some((t) => t.id === tabParam)
      ? tabParam
      : 'discussions';

  const [activeTab, setActiveTab] = useState<CommunityTab>(validTab);
  const [threads, setThreads] = useState<DiscussionThread[]>([]);
  const [loadingThreads, setLoadingThreads] = useState(true);
  const [activeThreadId, setActiveThreadId] = useState<string>('');
  const [replyText, setReplyText] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);
  const [newTopic, setNewTopic] = useState<string>('Mercados');
  const [newTitle, setNewTitle] = useState('');
  const [newExcerpt, setNewExcerpt] = useState('');
  const [actionError, setActionError] = useState('');
  const [saving, setSaving] = useState(false);
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);
  const [groupExtraCounts, setGroupExtraCounts] = useState<Record<string, number>>({});
  const [togglingGroupId, setTogglingGroupId] = useState<string | null>(null);
  const [labLang, setLabLang] = useState<'python' | 'r'>('python');

  const fetchThreads = useCallback(async () => {
    try {
      const res = await fetch('/api/discussions');
      if (!res.ok) return;
      const data = await res.json();
      const list: DiscussionThread[] = data.discussions ?? [];
      setThreads(list);
      setActiveThreadId((prev) =>
        list.some((t) => t.id === prev) ? prev : list[0]?.id ?? ''
      );
    } finally {
      setLoadingThreads(false);
    }
  }, []);

  const fetchGroups = useCallback(async () => {
    try {
      const res = await fetch('/api/groups', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      setJoinedGroups(Array.isArray(data.joinedGroupIds) ? data.joinedGroupIds : []);
      setGroupExtraCounts(
        data.counts && typeof data.counts === 'object' ? data.counts : {}
      );
    } catch {
      // mantém estado atual em caso de falha momentânea
    }
  }, []);

  useEffect(() => {
    fetchThreads();
  }, [fetchThreads]);

  useEffect(() => {
    fetchGroups();
  }, [fetchGroups, status]);

  useEffect(() => {
    if (tabParam && tabItems.some((t) => t.id === tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const switchTab = (tab: CommunityTab) => {
    setActiveTab(tab);
    router.replace(`/community?tab=${tab}`, { scroll: false });
  };

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? threads[0] ?? null;

  const handleCreateDiscussion = async (e: FormEvent) => {
    e.preventDefault();
    setActionError('');
    setSaving(true);

    try {
      const res = await fetch('/api/discussions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'discussion',
          topic: newTopic,
          title: newTitle.trim(),
          excerpt: newExcerpt.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error ?? 'Erro ao publicar discussão.');
        return;
      }

      setNewTitle('');
      setNewExcerpt('');
      setShowNewForm(false);
      await fetchThreads();
      if (data.discussion?.id) {
        setActiveThreadId(String(data.discussion.id));
      }
    } catch {
      setActionError('Erro de ligação ao servidor.');
    } finally {
      setSaving(false);
    }
  };

  const handleReplySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeThread) return;
    const cleaned = replyText.trim();
    if (!cleaned) return;

    setActionError('');
    setSaving(true);

    try {
      const res = await fetch('/api/discussions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'reply',
          discussionId: activeThread.id,
          text: cleaned,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error ?? 'Erro ao publicar comentário.');
        return;
      }
      setReplyText('');
      await fetchThreads();
    } catch {
      setActionError('Erro de ligação ao servidor.');
    } finally {
      setSaving(false);
    }
  };

  const toggleGroup = async (groupId: string) => {
    if (!isAuthenticated) {
      router.push('/login?callbackUrl=/community?tab=groups');
      return;
    }
    setActionError('');
    setTogglingGroupId(groupId);
    try {
      const res = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error ?? 'Não foi possível atualizar a adesão ao grupo.');
        return;
      }
      await fetchGroups();
    } catch {
      setActionError('Erro de ligação ao servidor.');
    } finally {
      setTogglingGroupId(null);
    }
  };

  const currentLab = labSnippets[labLang];

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
            Prisma Community & Lab
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
            Conhecimento que se constrói em conjunto.
          </h1>
          <p className="mt-4 text-base leading-8 text-white/60">
            Área dedicada à discussão técnica entre analistas, grupos de
            investigação e desenvolvimento de código em Python e R no Prisma Lab.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => {
                switchTab('discussions');
                setShowNewForm((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition hover:bg-blue-500"
            >
              <Plus className="h-4 w-4" />
              Nova discussão
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition hover:border-white/50"
            >
              Entrar para publicar →
            </Link>
          )}
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Módulos da Comunidade Prisma"
        className="mt-8 inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1.5"
      >
        {tabItems.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => switchTab(tab.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white'
                : 'text-white/65 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'discussions' && (
        <div className="mt-8 space-y-6">
          {showNewForm && isAuthenticated && (
            <form
              onSubmit={handleCreateDiscussion}
              className="rounded-2xl border border-blue-400/30 bg-[#111D31] p-6 sm:p-7"
            >
              <h2 className="font-display text-lg font-semibold text-white">
                Publicar nova discussão
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <select
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#0B1220] px-4 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
                >
                  {topicOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Título da discussão..."
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-blue-400 focus:outline-none sm:col-span-2"
                />
              </div>
              <textarea
                rows={3}
                required
                value={newExcerpt}
                onChange={(e) => setNewExcerpt(e.target.value)}
                placeholder="Descreva a questão, hipótese ou metodologia em debate..."
                className="mt-4 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-blue-400 focus:outline-none"
              />
              <div className="mt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-white/75"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-60"
                >
                  {saving ? 'A publicar...' : 'Publicar discussão'}
                </button>
              </div>
            </form>
          )}

          {actionError && (
            <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
              {actionError}
            </p>
          )}

          {loadingThreads ? (
            <p className="text-sm text-white/50">A carregar discussões...</p>
          ) : threads.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111D31] p-10 text-center">
              <h2 className="font-display text-xl font-semibold text-white">
                Ainda não existem discussões registadas
              </h2>
              <p className="mt-2 text-sm text-white/60">
                Inicie o primeiro debate técnico da comunidade Prisma.
              </p>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => setShowNewForm(true)}
                  className="mt-6 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Publicar primeira discussão
                </button>
              ) : (
                <Link
                  href="/login"
                  className="mt-6 inline-flex rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#0B1220] hover:bg-blue-100"
                >
                  Entrar para iniciar discussão
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                {threads.map((thread) => {
                  const isSelected = activeThread?.id === thread.id;
                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => setActiveThreadId(thread.id)}
                      className={`w-full rounded-2xl border p-5 text-left transition ${
                        isSelected
                          ? 'border-blue-400/50 bg-[#132038]'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs text-white/50">
                        <span className="font-medium text-blue-300">
                          {thread.topic}
                        </span>
                        <span>{thread.timestamp}</span>
                      </div>
                      <h2 className="mt-2 font-display text-base font-semibold text-white">
                        {thread.title}
                      </h2>
                      <p className="mt-2 text-xs text-white/55">
                        {thread.author} · {thread.replies.length}{' '}
                        {thread.replies.length === 1 ? 'resposta' : 'respostas'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {activeThread && (
                <div className="rounded-2xl border border-white/10 bg-[#111D31] p-7 lg:col-span-7">
                  <div className="flex items-center gap-2 text-xs text-blue-300">
                    <MessagesSquare className="h-4 w-4" />
                    <span>{activeThread.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white/50">{activeThread.timestamp}</span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                    {activeThread.title}
                  </h2>
                  <p className="mt-1 text-xs text-white/50">
                    Publicado por {activeThread.author} ({activeThread.role})
                  </p>

                  <p className="mt-5 text-sm leading-7 text-white/75">
                    {activeThread.excerpt}
                  </p>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <h3 className="text-xs font-semibold tracking-[0.12em] text-white/50">
                      Respostas ({activeThread.replies.length})
                    </h3>

                    <div className="mt-4 space-y-4">
                      {activeThread.replies.length === 0 ? (
                        <p className="text-sm text-white/45">
                          Ainda sem comentários. Partilhe a primeira observação abaixo.
                        </p>
                      ) : (
                        activeThread.replies.map((rep) => (
                          <div
                            key={rep.id}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-white">
                                {rep.author}{' '}
                                <span className="font-normal text-white/45">
                                  · {rep.role}
                                </span>
                              </span>
                              <span className="text-white/40">{rep.time}</span>
                            </div>
                            <p className="mt-2 text-sm leading-6 text-white/70">
                              {rep.text}
                            </p>
                          </div>
                        ))
                      )}
                    </div>

                    {isAuthenticated ? (
                      <form onSubmit={handleReplySubmit} className="mt-6">
                        <label
                          htmlFor="community-reply"
                          className="block text-xs font-medium text-white/60"
                        >
                          Adicionar comentário
                        </label>
                        <div className="mt-2 flex gap-3">
                          <input
                            id="community-reply"
                            type="text"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Escreva uma nota técnica ou questão..."
                            className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-blue-400 focus:outline-none"
                          />
                          <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition hover:bg-blue-500 disabled:opacity-60"
                          >
                            <Send className="h-3.5 w-3.5" />
                            Publicar
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-white/65">
                        <Link href="/login" className="font-semibold text-blue-300 hover:text-white">
                          Inicie sessão
                        </Link>{' '}
                        para participar neste debate.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'groups' && (
        <div className="mt-8 space-y-4">
          {actionError && (
            <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
              {actionError}
            </p>
          )}
          <div className="grid gap-6 md:grid-cols-2">
            {communityGroups.map((grp) => {
              const joined = joinedGroups.includes(grp.id);
              const totalMembers = grp.members + (groupExtraCounts[grp.id] ?? 0);
              const isBusy = togglingGroupId === grp.id;
              return (
                <article
                  key={grp.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111D31] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-blue-300">
                        {grp.access === 'Privado' ? (
                          <Lock className="h-3.5 w-3.5" />
                        ) : (
                          <UsersRound className="h-3.5 w-3.5" />
                        )}
                        Grupo {grp.access}
                      </span>
                      <span className="font-mono text-white/50 tabular-nums">
                        {totalMembers} membros · {grp.cadence}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-semibold text-white">
                      {grp.name}
                    </h2>
                    <p className="mt-1 text-xs text-blue-300/80">{grp.focus}</p>
                    <p className="mt-4 text-sm leading-6 text-white/65">
                      {grp.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-xs text-white/45">
                      {joined ? 'A acompanhar este grupo' : 'Aberto a membros'}
                    </span>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => toggleGroup(grp.id)}
                      className={`rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition disabled:opacity-60 ${
                        joined
                          ? 'border border-white/20 bg-white/10 text-white hover:bg-white/15'
                          : 'bg-blue-600 text-white hover:bg-blue-500'
                      }`}
                    >
                      {isBusy
                        ? 'A guardar...'
                        : joined
                          ? grp.access === 'Privado'
                            ? 'Pedido enviado'
                            : 'Membro activo'
                          : grp.access === 'Privado'
                            ? 'Solicitar acesso'
                            : 'Participar'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'knowledge' && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {researchCatalog.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111D31] p-7"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <BookOpen className="h-4 w-4 text-blue-300" />
                  <span className="font-mono text-blue-300">{item.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>
                <h2 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  {item.abstract}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href={`/research?category=${encodeURIComponent(item.category)}`}
                  className="text-xs font-semibold text-blue-300 transition hover:text-white"
                >
                  Abrir na biblioteca de investigação →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'lab' && (
        <div className="mt-8 rounded-3xl border border-white/10 bg-[#111D31] p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                <Code2 className="h-4 w-4" />
                <span>Prisma Lab · Desenvolvimento Futuro (Fase 7)</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                Ambiente de análise quantitativa em Python e R
              </h2>
              <p className="mt-1 text-sm text-white/55">
                {currentLab.description}
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setLabLang('python')}
                className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                  labLang === 'python'
                    ? 'bg-blue-600 text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Python
              </button>
              <button
                type="button"
                onClick={() => setLabLang('r')}
                className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                  labLang === 'r'
                    ? 'bg-blue-600 text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                R
              </button>
            </div>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080E1A] lg:col-span-7">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-white/55">
                <span className="font-mono text-white/85">
                  {currentLab.filename}
                </span>
                <span className="font-mono">{currentLab.language}</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-blue-100">
                <code>{currentLab.code}</code>
              </pre>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">
                  Saída Estatística Simulada
                </h3>
                <div className="mt-4 divide-y divide-white/10">
                  {currentLab.outputs.map((row) => (
                    <div
                      key={row.metric}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <span className="text-white/55">{row.metric}</span>
                      <span className="font-mono font-semibold text-white tabular-nums">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[11px] text-white/45">
                  Visualização de série resultante (ilustrativa)
                </p>
                <div className="mt-3 flex h-20 items-end gap-1.5">
                  {currentLab.series.map((v, i) => {
                    const max = Math.max(...currentLab.series);
                    const min = Math.min(...currentLab.series) * 0.85;
                    const pct = Math.max(
                      18,
                      Math.round(((v - min) / (max - min || 1)) * 100)
                    );
                    return (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-blue-600/60 to-cyan-400/80"
                        style={{ height: `${pct}%` }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CommunityPage() {
  return (
    <SiteShell theme="dark">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 text-sm text-white/50">
            A carregar comunidade Prisma...
          </div>
        }
      >
        <CommunityContent />
      </Suspense>
    </SiteShell>
  );
}
