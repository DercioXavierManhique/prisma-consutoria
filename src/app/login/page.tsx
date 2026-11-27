'use client';

import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';
import { LogIn, LogOut, ShieldCheck } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';

export default function LoginPage() {
  const { data: session, status } = useSession();

  return (
    <SiteShell theme="dark">
      <div className="mx-auto flex max-w-7xl justify-center px-6 py-20 lg:py-28">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111D31] p-8 shadow-2xl sm:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-blue-300">
            <ShieldCheck className="h-4 w-4" />
            <span>Acesso Institucional Prisma</span>
          </div>

          {status === 'loading' ? (
            <p className="mt-6 text-sm text-white/60">A verificar sessão...</p>
          ) : session?.user ? (
            <div className="mt-6">
              <h1 className="font-display text-2xl font-bold text-white">
                Sessão iniciada
              </h1>
              <p className="mt-3 text-sm leading-6 text-white/65">
                Está ligado como{' '}
                <span className="font-semibold text-white">
                  {session.user.name ?? session.user.email}
                </span>
                .
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/community"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1220] transition hover:bg-blue-100"
                >
                  Aceder à Comunidade
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-white/50 hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                  Terminar sessão (Logout)
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <h1 className="font-display text-3xl font-bold text-white">
                Entrar no Prisma
              </h1>
              <p className="mt-3 text-sm leading-6 text-white/60">
                Aceda à área de investigação, discussões da comunidade e espaço
                de clientes com autenticação segura Google.
              </p>

              <button
                type="button"
                onClick={() => signIn('google', { callbackUrl: '/' })}
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1220] transition hover:bg-blue-100"
              >
                <LogIn className="h-4 w-4" />
                Continuar com Google
              </button>

              <p className="mt-6 text-center text-xs text-white/45">
                Autenticação encriptada via servidor (OAuth 2.0).
              </p>
            </div>
          )}
        </div>
      </div>
    </SiteShell>
  );
}