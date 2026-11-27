'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Inbox,
  Lock,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

type RequestStatus = 'novo' | 'em_analise' | 'contactado' | 'arquivado';

interface ClientProfile {
  name: string;
  email: string;
  role: string;
}

interface ClientRequestItem {
  id: number;
  name: string;
  organization: string | null;
  email: string;
  interest: string;
  message: string;
  status: string;
  createdAt: string;
}

interface DeliverableItem {
  id: number;
  requestId: number | null;
  title: string;
  summary: string;
  documentUrl: string;
  createdAt: string;
}

const STATUS_META: Record<
  RequestStatus,
  { label: string; step: number; classes: string }
> = {
  novo: {
    label: 'Novo pedido',
    step: 1,
    classes: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  },
  em_analise: {
    label: 'Em análise técnica',
    step: 2,
    classes: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  },
  contactado: {
    label: 'Em acompanhamento / Contactado',
    step: 3,
    classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  },
  arquivado: {
    label: 'Concluído / Arquivado',
    step: 4,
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

export default function ClientAreaPage() {
  const { status: sessionStatus } = useSession();
  const [profile, setProfile] = useState<ClientProfile | null>(null);
  const [requests, setRequests] = useState<ClientRequestItem[]>([]);
  const [deliverables, setDeliverables] = useState<DeliverableItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorState, setErrorState] = useState<'unauthenticated' | 'server' | null>(null);

  const loadClientOverview = useCallback(async () => {
    setLoading(true);
    setErrorState(null);
    try {
      const res = await fetch('/api/client/overview', { cache: 'no-store' });
      if (res.status === 401) {
        setErrorState('unauthenticated');
        return;
      }
      if (!res.ok) {
        setErrorState('server');
        return;
      }
      const data = await res.json();
      setProfile(data.profile ?? null);
      setRequests(Array.isArray(data.requests) ? data.requests : []);
      setDeliverables(Array.isArray(data.deliverables) ? data.deliverables : []);
    } catch {
      setErrorState('server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (sessionStatus === 'loading') return;
    if (sessionStatus === 'unauthenticated') {
      setLoading(false);
      setErrorState('unauthenticated');
      return;
    }
    loadClientOverview();
  }, [sessionStatus, loadClientOverview]);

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
              Início
            </Link>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-sky-400" />
              <span className="text-sm font-semibold tracking-wider uppercase text-white">
                PRISMA Área do Cliente
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {profile?.role === 'admin' && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-200 transition hover:bg-sky-500/25"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Painel Admin
              </Link>
            )}
            <button
              type="button"
              onClick={loadClientOverview}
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
            A carregar a sua área reservada...
          </div>
        ) : errorState === 'unauthenticated' ? (
          <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <Lock className="mx-auto mb-4 h-10 w-10 text-sky-400" />
            <h1 className="text-xl font-semibold text-white">Área Reservada a Clientes</h1>
            <p className="mt-2 text-sm text-slate-300">
              Inicie sessão para acompanhar os seus pedidos de consultoria e aceder aos relatórios
              entregues pela equipa Prisma.
            </p>
            <Link
              href="/login?callbackUrl=/cliente"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Entrar com Google
            </Link>
          </div>
        ) : errorState === 'server' ? (
          <div className="mx-auto max-w-md rounded-2xl border border-amber-500/20 bg-amber-500/5 p-8 text-center">
            <AlertCircle className="mx-auto mb-4 h-10 w-10 text-amber-400" />
            <h1 className="text-xl font-semibold text-white">Erro ao carregar dados</h1>
            <p className="mt-2 text-sm text-slate-300">
              Não foi possível carregar os seus pedidos neste momento.
            </p>
            <button
              type="button"
              onClick={loadClientOverview}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Tentar novamente
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-400">
                  Perfil Autenticado
                </p>
                <h1 className="mt-1 text-2xl font-semibold text-white">
                  {profile?.name ?? 'Cliente Prisma'}
                </h1>
                <p className="mt-0.5 text-sm text-slate-400">{profile?.email}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/consulting"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
                >
                  Explorar serviços
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  <PlusCircle className="h-4 w-4" />
                  Novo pedido de consultoria
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-400">
                  <span>Os Meus Pedidos</span>
                  <Inbox className="h-4 w-4 text-sky-400" />
                </div>
                <div className="mt-2 text-3xl font-semibold text-white">{requests.length}</div>
                <p className="mt-1 text-xs text-slate-400">
                  Solicitações submetidas e acompanhadas pela equipa Prisma
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-400">
                  <span>Relatórios & Entregáveis</span>
                  <FileText className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-2 text-3xl font-semibold text-white">
                  {deliverables.length}
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Estudos, pareceres e resultados disponibilizados para a sua conta
                </p>
              </div>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-400" />
                <h2 className="text-xl font-semibold text-white">
                  Relatórios e Documentos Entregues
                </h2>
              </div>

              {deliverables.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-slate-400">
                  Ainda não existem relatórios entregues para a sua conta. Quando a nossa equipa
                  publicar resultados de uma análise, ficarão disponíveis aqui.
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {deliverables.map((doc) => {
                    const href = safeDocumentHref(doc.documentUrl);
                    return (
                      <div
                        key={doc.id}
                        className="flex flex-col justify-between rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-emerald-300">
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Entregue
                            </span>
                            <span className="text-slate-400">{formatDate(doc.createdAt)}</span>
                          </div>
                          <h3 className="mt-2 text-base font-semibold text-white">{doc.title}</h3>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                            {doc.summary}
                          </p>
                        </div>

                        {href && (
                          <div className="mt-4 pt-3 border-t border-white/10">
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                            >
                              Abrir relatório / documento
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-sky-400" />
                <h2 className="text-xl font-semibold text-white">
                  Estado dos Pedidos de Consultoria
                </h2>
              </div>

              {requests.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
                  <p className="text-sm text-slate-400">
                    Ainda não submeteu nenhum pedido com esta conta ({profile?.email}).
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    Submeter primeiro pedido
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {requests.map((item) => {
                    const meta =
                      STATUS_META[item.status as RequestStatus] ?? STATUS_META.novo;
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-white/10 bg-white/5 p-5"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-white">
                                Pedido #{item.id} · {item.interest}
                              </span>
                              <span
                                className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium ${meta.classes}`}
                              >
                                {meta.label}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-slate-400">
                              Submetido em {formatDate(item.createdAt)}
                              {item.organization ? ` · ${item.organization}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                            {[1, 2, 3, 4].map((step) => (
                              <span
                                key={step}
                                className={`h-1.5 w-6 rounded-full ${
                                  step <= meta.step ? 'bg-sky-400' : 'bg-white/10'
                                }`}
                              />
                            ))}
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
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
