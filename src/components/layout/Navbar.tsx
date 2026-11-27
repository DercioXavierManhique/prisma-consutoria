'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { Briefcase, LogIn, LogOut, Menu, ShieldCheck, X } from 'lucide-react';
import PrismaLogo from '@/components/ui/PrismaLogo';

interface NavbarProps {
  theme: 'dark' | 'light';
}

const navLinks = [
  { label: 'Investment', href: '/investment' },
  { label: 'Intelligence', href: '/intelligence' },
  { label: 'Consulting', href: '/consulting' },
  { label: 'Research', href: '/research' },
  { label: 'Community', href: '/community' },
  { label: 'About', href: '/about' },
];

export default function Navbar({ theme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const pathname = usePathname();
  const { status } = useSession();
  const isDark = theme === 'dark';
  const isAuthenticated = status === 'authenticated';

  useEffect(() => {
    let active = true;
    if (!isAuthenticated) {
      setIsAdmin(false);
      return;
    }
    fetch('/api/client/overview', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active) {
          setIsAdmin(data?.profile?.role === 'admin');
        }
      })
      .catch(() => {
        if (active) setIsAdmin(false);
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-200 ${
        isDark
          ? 'border-white/10 bg-[#0B1220]/90 text-white'
          : 'border-slate-200/80 bg-white/95 text-[#0B1220]'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <PrismaLogo size={34} />
          <span className="font-display text-base font-bold tracking-[0.16em]">
            PRISMA
          </span>
        </Link>

        <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative shrink-0 whitespace-nowrap rounded-sm py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? isDark
                      ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-blue-400'
                      : 'text-[#0B1220] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-blue-600'
                    : isDark
                      ? 'text-white/65 hover:text-white'
                      : 'text-slate-600 hover:text-[#0B1220]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {isAuthenticated ? (
            <>
              <Link
                href="/cliente"
                className={`hidden shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition sm:inline-flex ${
                  isDark
                    ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                    : 'border-slate-200 bg-slate-50 text-[#0B1220] hover:bg-slate-100'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5 text-blue-500" />
                Área do Cliente
              </Link>

              {isAdmin && (
                <Link
                  href="/admin"
                  className={`hidden shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition xl:inline-flex ${
                    isDark
                      ? 'border-sky-400/30 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
                      : 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin
                </Link>
              )}

              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                title="Terminar sessão"
                className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border transition sm:inline-flex ${
                  isDark
                    ? 'border-white/15 text-white/70 hover:bg-white/10 hover:text-white'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-[#0B1220]'
                }`}
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={`hidden shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition sm:inline-flex ${
                isDark
                  ? 'border-white/15 text-white/80 hover:bg-white/10 hover:text-white'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <LogIn className="h-3.5 w-3.5" />
              Entrar
            </Link>
          )}

          <Link
            href="/contact"
            className={`hidden shrink-0 items-center justify-center rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:inline-flex ${
              isDark
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/20 hover:brightness-110'
                : 'bg-[#0B1220] text-white hover:bg-slate-800'
            }`}
          >
            Começar
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar navegação' : 'Abrir navegação'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden ${
              isDark
                ? 'border-white/15 text-white hover:bg-white/10'
                : 'border-slate-200 text-[#0B1220] hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className={`border-t px-6 py-5 lg:hidden ${
            isDark
              ? 'border-white/10 bg-[#0B1220] text-white'
              : 'border-slate-200 bg-white text-[#0B1220]'
          }`}
        >
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                pathname === '/'
                  ? isDark
                    ? 'bg-white/10 text-white'
                    : 'bg-slate-100 text-[#0B1220]'
                  : isDark
                    ? 'text-white/70 hover:bg-white/5 hover:text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1220]'
              }`}
            >
              Início
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  pathname === link.href
                    ? isDark
                      ? 'bg-white/10 text-white'
                      : 'bg-slate-100 text-[#0B1220]'
                    : isDark
                      ? 'text-white/70 hover:bg-white/5 hover:text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1220]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-2 border-t border-white/10 pt-3 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/cliente"
                    onClick={() => setMobileOpen(false)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isDark ? 'bg-white/10 text-white' : 'bg-slate-100 text-[#0B1220]'
                    }`}
                  >
                    <Briefcase className="h-4 w-4 text-blue-500" />
                    Área do Cliente
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                        isDark ? 'bg-sky-500/15 text-sky-200' : 'bg-blue-50 text-blue-700'
                      }`}
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Painel Admin
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      signOut({ callbackUrl: '/' });
                    }}
                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                      isDark ? 'text-rose-300 hover:bg-white/5' : 'text-rose-600 hover:bg-slate-50'
                    }`}
                  >
                    <LogOut className="h-4 w-4" />
                    Terminar sessão
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isDark ? 'bg-white/5 text-white' : 'bg-slate-100 text-[#0B1220]'
                  }`}
                >
                  <LogIn className="h-4 w-4" />
                  Entrar
                </Link>
              )}

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Começar
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
