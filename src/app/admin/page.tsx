'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  Inbox,
  Lock,
  MessageSquare,
  PlusCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';

type RequestStatus = 'novo' | 'em_analise' | 'contactado' | 'arquivado';
type UserRole = 'member' | 'admin';
type AdminTab = 'requests' | 'deliverables' | 'users' | 'discussions';

interface ClientRequestItem {
  id: number;
  name: string;
  organization: string | null;
  email: string;
  userEmail: string;
  interest: string;
  message: string;
  status: string;
  createdAt: string;
}

interface DeliverableItem {
  id: number;
  clientEmail: string;
  requestId: number | null;
  title: string;
  summary: string;
  documentUrl: string;
  createdAt: string;
}

interface UserItem {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

interface DiscussionItem {
  id: number;
  topic: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorEmail: string;
  replyCount: number;
  createdAt: string;
}

const STATUS_LABELS: Record<RequestStatus, { label: string; classes: string }> = {
  novo: {
    label: 'Novo',
    classes: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  },
  em_analise: {
    label: 'Em análise',
    classes: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  },
  contactado: {
    label: 'Contactado',
    classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  },
  arquivado: {
    label: 'Arquivado',
    classes: 'bg-slate-500/15 text-slate-300 border-slate-400/30',
  },
};

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('pt-PT', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function safeDocumentHref(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/')) return trimmed;
  return null;
}

export default function AdminPage() {
  const { data: session, status: sessionStatus } = useSession();
  const [activeTab, setActiveTab] = useState<AdminTab>('requests');
  const [requests, setRequests] = useState<ClientRequestItem[]>([]);
  const [deliverables, setDeliverables] = useState<DeliverableItem[]>([]);
  const [usersList, setUsersList] = useState<UserItem[]>([]);
  const [discussionsList, setDiscussionsList] = useState<DiscussionItem[]>([]);
  const [currentAdminId, setCurrentAdminId] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [accessError, setAccessError] = useState<'unauthenticated' | 'forbidden' | 'server' | null>(
    null
  );
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [statusFilter, setStatusFilter] = useState<'todos' | RequestStatus>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [confirmDeleteRequestId, setConfirmDeleteRequestId] = useState<number | null>(null);
  const [confirmDeleteDiscussionId, setConfirmDeleteDiscussionId] = useState<number | null>(null);
  const [confirmDeleteDeliverableId, setConfirmDeleteDeliverableId] = useState<number | null>(null);

  const [delivEmail, setDelivEmail] = useState('');
  const [delivRequestId, setDelivRequestId] = useState('');
  const [delivTitle, setDelivTitle] = useState('');
  const [delivSummary, setDelivSummary] = useState('');
  const [delivUrl, setDelivUrl] = useState('');

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setAccessError(null);
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (res.status === 401) {
        setAccessError('unauthenticated');
        return;
      }
      if (res.status === 403) {
        setAccessError('forbidden');
        return;
      }
      if (!res.ok) {
        setAccessError('server');
        return;
      }
      const data = await res.json();
      setCurrentAdminId(data.admin?.id ?? null);
      setRequests(Array.isArray(data.requests) ? data.requests : []);
      setDeliverables(Array.isArray(data.deliverables) ? data.deliverables : []);
      setUsersList(Array.isArray(data.users) ? data.users : []);
      setDiscussionsList(Array.isArray(data.discussions) ? data.discussions : []);
    } catch {
      setAccessError('server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (sessionStatus === 'loading') return;
    if (sessionStatus === 'unauthenticated') {
      setLoading(false);
      setAccessError('unauthenticated');
      return;
    }
    loadOverview();
  }, [sessionStatus, loadOverview]);

  const filteredRequests = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return requests.filter((item) => {
      const matchesStatus = statusFilter === 'todos' || item.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.organization ?? '').toLowerCase().includes(q) ||
        item.interest.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [requests, statusFilter, searchTerm]);

  const newRequestsCount = useMemo(
    () => requests.filter((r) => r.status === 'novo').length,
    [requests]
  );

  const totalRepliesCount = useMemo(
    () => discussionsList.reduce((acc, d) => acc + d.replyCount, 0),
    [discussionsList]
  );

  async function handleRequestStatusChange(id: number, newStatus: RequestStatus) {
    setBusyKey(`req-status-${id}`);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Erro ao atualizar estado.' });
        return;
      }
      setRequests((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );
      setFeedback({ type: 'ok', text: 'Estado do pedido atualizado.' });
    } catch {
      setFeedback({ type: 'err', text: 'Falha de rede ao atualizar pedido.' });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDeleteRequest(id: number) {
    setBusyKey(`req-del-${id}`);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/requests/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Erro ao remover pedido.' });
        return;
      }
      setRequests((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteRequestId(null);
      setFeedback({ type: 'ok', text: 'Pedido removido com sucesso.' });
    } catch {
      setFeedback({ type: 'err', text: 'Falha de rede ao remover pedido.' });
    } finally {
      setBusyKey(null);
    }
  }

  async function handlePublishDeliverable(e: FormEvent) {
    e.preventDefault();
    setBusyKey('deliv-create');
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/deliverables', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientEmail: delivEmail,
          requestId: delivRequestId || null,
          title: delivTitle,
          summary: delivSummary,
          documentUrl: delivUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Erro ao publicar relatório.' });
        return;
      }
      setDeliverables((prev) => [data.deliverable, ...prev]);
      setDelivTitle('');
      setDelivSummary('');
      setDelivUrl('');
      setDelivRequestId('');
      setFeedback({ type: 'ok', text: 'Relatório publicado na Área do Cliente!' });
    } catch {
      setFeedback({ type: 'err', text: 'Falha de rede ao publicar relatório.' });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDeleteDeliverable(id: number) {
    setBusyKey(`deliv-del-${id}`);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/deliverables/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Erro ao remover relatório.' });
        return;
      }
      setDeliverables((prev) => prev.filter((d) => d.id !== id));
      setConfirmDeleteDeliverableId(null);
      setFeedback({ type: 'ok', text: 'Relatório removido.' });
    } catch {
      setFeedback({ type: 'err', text: 'Falha de rede ao remover relatório.' });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleUserRoleChange(id: number, nextRole: UserRole) {
    setBusyKey(`user-role-${id}`);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: nextRole }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Erro ao alterar perfil.' });
        return;
      }
      setUsersList((prev) =>
        prev.map((u) => (u.id === id ? { ...u, role: nextRole } : u))
      );
      setFeedback({ type: 'ok', text: 'Perfil do utilizador atualizado.' });
    } catch {
      setFeedback({ type: 'err', text: 'Falha de rede ao atualizar utilizador.' });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDeleteDiscussion(id: number) {
    setBusyKey(`disc-del-${id}`);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/discussions/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Erro ao remover discussão.' });
        return;
      }
      setDiscussionsList((prev) => prev.filter((d) => d.id !== id));
      setConfirmDeleteDiscussionId(null);
      setFeedback({ type: 'ok', text: 'Discussão removida da comunidade.' });
    } catch {
      setFeedback({ type: 'err', text: 'Falha de rede ao remover discussão.' });
    } finally {
      setBusyKey(null);
    }
  }

  function startDeliverableFromRequest(reqItem: ClientRequestItem) {
    setDelivEmail(reqItem.userEmail || reqItem.email);
    setDelivRequestId(String(reqItem.id));
    setDelivTitle(`Relatório: ${reqItem.interest}`);
    setActiveTab('deliverables');
  }

  return (
    <div className="min-h-screen bg-[#040B24] text-slate-100">
      <header className="border-b border-white/10 bg-[#050E2D]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar ao site
            </Link>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-sky-400" />
              <span className="text-sm font-semibold tracking-wider uppercase text-white">
                PRISMA Admin
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/cliente"
              className="hidden rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 sm:inline-flex"
            >
              Ver Área do Cliente
            </Link>
            {session?.user?.email && (
              <span className="hidden text-xs text-slate-400 md:inline">
                {session.user.email}
              </span>
            )}
            <button
              type="button"
              onClick={loadOverview}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Atualizar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center text-slate-300">
            A carregar painel administrativo...
          </div>
        ) : accessError === 'unauthenticated' ? (
          <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <Lock className="mx-auto mb-4 h-10 w-10 text-sky-400" />
            <h1 className="text-xl font-semibold text-white">Autenticação necessária</h1>
            <p className="mt-2 text-sm text-slate-300">
              Inicie sessão com a sua conta de administrador para aceder à gestão da Prisma.
            </p>
            <Link
              href="/login?callbackUrl=/admin"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Entrar com Google
            </Link>
          </div>
        ) : accessError === 'forbidden' ? (
          <div className="mx-auto max-w-md rounded-2xl border border-rose-500/20 bg-rose-500/5 p-8 text-center">
            <AlertCircle className="mx-auto mb-4 h-10 w-10 text-rose-400" />
            <h1 className="text-xl font-semibold text-white">Acesso reservado</h1>
            <p className="mt-2 text-sm text-slate-300">
              A sua conta ({session?.user?.email}) não tem permissão de administrador.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
            >
              Regressar ao início
            </Link>
          </div>
        ) : accessError === 'server' ? (
          <div className="mx-auto max-w-md rounded-2xl border border-amber-500/20 bg-amber-500/5 p-8 text-center">
            <AlertCircle className="mx-auto mb-4 h-10 w-10 text-amber-400" />
            <h1 className="text-xl font-semibold text-white">Erro ao carregar dados</h1>
            <p className="mt-2 text-sm text-slate-300">
              Não foi possível obter os registos administrativos. Tente atualizar novamente.
            </p>
            <button
              type="button"
              onClick={loadOverview}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Tentar novamente
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-white">
                Centro de Gestão & Operações
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Pedidos de consultoria, entrega de relatórios, contas registadas e moderação.
              </p>
            </div>

            {feedback && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                  feedback.type === 'ok'
                    ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                    : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                }`}
              >
                {feedback.type === 'ok' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-400">
                  <span>Pedidos</span>
                  <Inbox className="h-4 w-4 text-sky-400" />
                </div>
                <div className="mt-3 text-3xl font-semibold text-white">{requests.length}</div>
                <div className="mt-1 text-xs text-sky-300">{newRequestsCount} novo(s)</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-400">
                  <span>Entregáveis</span>
                  <FileText className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-3 text-3xl font-semibold text-white">{deliverables.length}</div>
                <div className="mt-1 text-xs text-slate-400">Relatórios publicados</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-400">
                  <span>Contas</span>
                  <Users className="h-4 w-4 text-sky-400" />
                </div>
                <div className="mt-3 text-3xl font-semibold text-white">{usersList.length}</div>
                <div className="mt-1 text-xs text-slate-400">
                  {usersList.filter((u) => u.role === 'admin').length} admin(s)
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-400">
                  <span>Comunidade</span>
                  <MessageSquare className="h-4 w-4 text-sky-400" />
                </div>
                <div className="mt-3 text-3xl font-semibold text-white">
                  {discussionsList.length}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {totalRepliesCount} resposta(s)
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('requests')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activeTab === 'requests'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <Inbox className="h-4 w-4" />
                Pedidos ({requests.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('deliverables')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activeTab === 'deliverables'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <FileText className="h-4 w-4" />
                Entregáveis ({deliverables.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('users')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activeTab === 'users'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <Users className="h-4 w-4" />
                Utilizadores ({usersList.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('discussions')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  activeTab === 'discussions'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <MessageSquare className="h-4 w-4" />
                Comunidade ({discussionsList.length})
              </button>
            </div>

            {activeTab === 'requests' && (
              <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Pesquisar por nome, organização, email..."
                      className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(['todos', 'novo', 'em_analise', 'contactado', 'arquivado'] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                            statusFilter === st
                              ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                              : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                          }`}
                        >
                          {st === 'todos' ? 'Todos' : STATUS_LABELS[st].label}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {filteredRequests.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-sm text-slate-400">
                    Nenhum pedido encontrado com estes critérios.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredRequests.map((item) => {
                      const badge =
                        STATUS_LABELS[item.status as RequestStatus] ?? STATUS_LABELS.novo;
                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-white/20"
                        >
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-base font-semibold text-white">
                                  #{item.id} · {item.name}
                                </h2>
                                {item.organization && (
                                  <span className="text-xs text-slate-400">
                                    · {item.organization}
                                  </span>
                                )}
                                <span
                                  className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${badge.classes}`}
                                >
                                  {badge.label}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                                <span>{item.email}</span>
                                {item.userEmail && item.userEmail !== item.email && (
                                  <span>Conta: {item.userEmail}</span>
                                )}
                                <span>Área: {item.interest}</span>
                                <span>{formatDate(item.createdAt)}</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => startDeliverableFromRequest(item)}
                                className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20"
                              >
                                <PlusCircle className="h-3.5 w-3.5" />
                                Publicar relatório
                              </button>

                              <select
                                value={item.status}
                                disabled={busyKey === `req-status-${item.id}`}
                                onChange={(e) =>
                                  handleRequestStatusChange(
                                    item.id,
                                    e.target.value as RequestStatus
                                  )
                                }
                                className="rounded-lg border border-white/15 bg-[#071134] px-2.5 py-1.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                              >
                                <option value="novo">Novo</option>
                                <option value="em_analise">Em análise</option>
                                <option value="contactado">Contactado</option>
                                <option value="arquivado">Arquivado</option>
                              </select>

                              {confirmDeleteRequestId === item.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={busyKey === `req-del-${item.id}`}
                                    onClick={() => handleDeleteRequest(item.id)}
                                    className="rounded-lg bg-rose-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-400 disabled:opacity-50"
                                  >
                                    Confirmar
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteRequestId(null)}
                                    className="rounded-lg border border-white/15 px-2 py-1.5 text-xs text-slate-300 hover:bg-white/10"
                                  >
                                    Cancelar
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteRequestId(item.id)}
                                  title="Remover pedido"
                                  className="rounded-lg border border-white/10 p-1.5 text-slate-400 transition hover:border-rose-400/40 hover:text-rose-300"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="mt-3 whitespace-pre-wrap rounded-xl bg-[#040B24]/60 p-3.5 text-sm leading-relaxed text-slate-200">
                            {item.message}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'deliverables' && (
              <div className="grid gap-6 lg:grid-cols-5">
                <form
                  onSubmit={handlePublishDeliverable}
                  className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5 lg:col-span-2"
                >
                  <h2 className="text-base font-semibold text-white">
                    Publicar Relatório para Cliente
                  </h2>

                  <div>
                    <label className="block text-xs text-slate-300">Email da conta cliente *</label>
                    <input
                      type="email"
                      required
                      value={delivEmail}
                      onChange={(e) => setDelivEmail(e.target.value)}
                      placeholder="cliente@gmail.com"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#040B24]/80 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300">ID do Pedido (opcional)</label>
                    <input
                      type="number"
                      min={1}
                      value={delivRequestId}
                      onChange={(e) => setDelivRequestId(e.target.value)}
                      placeholder="Ex: 1"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#040B24]/80 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300">Título do relatório *</label>
                    <input
                      type="text"
                      required
                      value={delivTitle}
                      onChange={(e) => setDelivTitle(e.target.value)}
                      placeholder="Ex: Estudo Quantitativo de Carteira Q4"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#040B24]/80 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300">
                      Resumo executivo / resultados *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={delivSummary}
                      onChange={(e) => setDelivSummary(e.target.value)}
                      placeholder="Principais conclusões, indicadores ou instruções..."
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#040B24]/80 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300">
                      Link do PDF / documento (opcional)
                    </label>
                    <input
                      type="text"
                      value={delivUrl}
                      onChange={(e) => setDelivUrl(e.target.value)}
                      placeholder="https://..."
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#040B24]/80 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busyKey === 'deliv-create'}
                    className="w-full rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-50"
                  >
                    {busyKey === 'deliv-create' ? 'A publicar...' : 'Publicar na Área do Cliente'}
                  </button>
                </form>

                <div className="space-y-3 lg:col-span-3">
                  {deliverables.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-sm text-slate-400">
                      Ainda não publicou nenhum relatório para clientes.
                    </div>
                  ) : (
                    deliverables.map((doc) => {
                      const href = safeDocumentHref(doc.documentUrl);
                      return (
                        <div
                          key={doc.id}
                          className="rounded-2xl border border-white/10 bg-white/5 p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-xs text-sky-300">
                                Cliente: {doc.clientEmail}
                                {doc.requestId ? ` · Pedido #${doc.requestId}` : ''}
                              </div>
                              <h3 className="mt-1 text-base font-semibold text-white">
                                {doc.title}
                              </h3>
                              <p className="mt-1 text-xs text-slate-400">
                                {formatDate(doc.createdAt)}
                              </p>
                            </div>

                            {confirmDeleteDeliverableId === doc.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={busyKey === `deliv-del-${doc.id}`}
                                  onClick={() => handleDeleteDeliverable(doc.id)}
                                  className="rounded-lg bg-rose-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-400 disabled:opacity-50"
                                >
                                  Confirmar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteDeliverableId(null)}
                                  className="rounded-lg border border-white/15 px-2 py-1.5 text-xs text-slate-300 hover:bg-white/10"
                                >
                                  Cancelar
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteDeliverableId(doc.id)}
                                className="rounded-lg border border-white/10 p-1.5 text-slate-400 transition hover:border-rose-400/40 hover:text-rose-300"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>

                          <p className="mt-3 whitespace-pre-wrap text-sm text-slate-300">
                            {doc.summary}
                          </p>

                          {href && (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1.5 text-xs text-sky-300 hover:underline"
                            >
                              Abrir documento
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="px-5 py-3">Nome</th>
                        <th className="px-5 py-3">Email</th>
                        <th className="px-5 py-3">Registo</th>
                        <th className="px-5 py-3">Perfil</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {usersList.map((u) => {
                        const isSelf = u.id === currentAdminId;
                        return (
                          <tr key={u.id} className="hover:bg-white/5">
                            <td className="px-5 py-3.5 font-medium text-white">
                              {u.name} {isSelf && <span className="text-xs text-sky-400">(você)</span>}
                            </td>
                            <td className="px-5 py-3.5 text-slate-300">{u.email}</td>
                            <td className="px-5 py-3.5 text-xs text-slate-400">
                              {formatDate(u.createdAt)}
                            </td>
                            <td className="px-5 py-3.5">
                              <select
                                value={u.role}
                                disabled={isSelf || busyKey === `user-role-${u.id}`}
                                onChange={(e) =>
                                  handleUserRoleChange(u.id, e.target.value as UserRole)
                                }
                                className="rounded-lg border border-white/15 bg-[#071134] px-2.5 py-1 text-xs text-white disabled:opacity-50"
                              >
                                <option value="member">member</option>
                                <option value="admin">admin</option>
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'discussions' && (
              <div className="space-y-3">
                {discussionsList.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-sm text-slate-400">
                    Ainda não existem discussões na comunidade.
                  </div>
                ) : (
                  discussionsList.map((d) => (
                    <div
                      key={d.id}
                      className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-sky-500/15 px-2 py-0.5 text-[11px] font-medium text-sky-300">
                            {d.topic}
                          </span>
                          <span className="text-xs text-slate-400">
                            {d.replyCount} resposta(s) · {formatDate(d.createdAt)}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-white">{d.title}</h3>
                        <p className="text-sm text-slate-300">{d.excerpt}</p>
                        <div className="text-xs text-slate-400">
                          Autor: {d.authorName} ({d.authorEmail})
                        </div>
                      </div>

                      <div className="shrink-0">
                        {confirmDeleteDiscussionId === d.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={busyKey === `disc-del-${d.id}`}
                              onClick={() => handleDeleteDiscussion(d.id)}
                              className="rounded-lg bg-rose-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-400 disabled:opacity-50"
                            >
                              Confirmar
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteDiscussionId(null)}
                              className="rounded-lg border border-white/15 px-2 py-1.5 text-xs text-slate-300 hover:bg-white/10"
                            >
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteDiscussionId(d.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 transition hover:border-rose-400/40 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remover
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
