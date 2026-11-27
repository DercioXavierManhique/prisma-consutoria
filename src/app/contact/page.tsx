'use client';

import { FormEvent, Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Mail } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';

const interestOptions = [
  'Investment Research',
  'Market Intelligence',
  'Consulting',
  'Financial Analytics',
  'Business Analytics',
  'Modelação Estatística',
  'Research & Dados',
  'Parcerias / Comunidade',
];

function ContactContent() {
  const searchParams = useSearchParams();
  const initialArea = searchParams.get('area');
  const defaultInterest =
    initialArea && interestOptions.includes(initialArea)
      ? initialArea
      : 'Consulting';

  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor, indique o seu nome completo.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Por favor, introduza um endereço de email válido.');
      return;
    }
    if (message.trim().length < 15) {
      setError(
        'Descreva brevemente o seu pedido ou contexto (mínimo de 15 caracteres).'
      );
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          organization: organization.trim(),
          email: email.trim(),
          interest,
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Não foi possível enviar o seu pedido.');
        return;
      }

      setSubmitted(true);
    } catch {
      setError('Erro de ligação ao servidor. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
            Contacto Institucional
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
            Iniciar uma conversa com o Prisma.
          </h1>
          <p className="mt-5 text-base leading-8 text-white/60">
            Para pedidos de consultoria analítica, estudos sectoriais, acesso a
            séries de investigação ou parcerias institucionais.
          </p>

          <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
            <div>
              <p className="text-xs font-medium text-white/45">
                Correio electrónico directo
              </p>
              <a
                href="mailto:contacto@prisma.co.mz"
                className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-blue-300 transition hover:text-white"
              >
                <Mail className="h-4 w-4" />
                contacto@prisma.co.mz
              </a>
            </div>

            <div>
              <p className="text-xs font-medium text-white/45">
                Áreas de atendimento
              </p>
              <p className="mt-1.5 text-sm leading-6 text-white/70">
                Investment Research · Market Intelligence · Consultoria
                Estatística & Financeira · Investigação Conjunta
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-3xl border border-emerald-400/30 bg-[#111D31] p-8 sm:p-10">
              <CheckCircle2 className="h-10 w-10 text-emerald-400" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                Pedido registado na base de dados
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Obrigado, <span className="font-semibold text-white">{name}</span>.
                O seu pedido referente a{' '}
                <span className="font-semibold text-blue-300">{interest}</span>{' '}
                foi guardado para análise da equipa Prisma. Responderemos para{' '}
                <span className="font-mono text-white">{email}</span>.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold text-white hover:border-white/50"
                >
                  Enviar nova mensagem
                </button>
                <Link
                  href="/"
                  className="rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#0B1220] hover:bg-blue-100"
                >
                  Voltar ao início
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-[#111D31] p-7 sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-white/70"
                  >
                    Nome completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: Ana Mondlane"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-medium text-white/70"
                  >
                    Organização / Instituição
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Opcional"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-white/70"
                  >
                    Email profissional
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@organizacao.co.mz"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-medium text-white/70"
                  >
                    Área de interesse
                  </label>
                  <select
                    id="contact-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B1220] px-4 py-3 text-sm text-white focus:border-blue-400 focus:outline-none"
                  >
                    {interestOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-white/70"
                >
                  Contexto do pedido ou projecto
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descreva os objectivos analíticos, prazos ou questões que gostaria de abordar..."
                  className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-blue-400 focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200"
                >
                  {error}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-white/45">
                  Resposta institucional habitual em 1–2 dias úteis.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 whitespace-nowrap transition hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? 'A guardar...' : 'Enviar pedido →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <SiteShell theme="dark">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 text-sm text-white/50">
            A carregar formulário de contacto...
          </div>
        }
      >
        <ContactContent />
      </Suspense>
    </SiteShell>
  );
}
