'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PageSequenceNavProps {
  theme: 'dark' | 'light';
}

const pageSequence = [
  { path: '/', index: '01', label: 'Início' },
  { path: '/investment', index: '02', label: 'Investment' },
  { path: '/intelligence', index: '03', label: 'Intelligence' },
  { path: '/consulting', index: '04', label: 'Consulting' },
  { path: '/research', index: '05', label: 'Research' },
  { path: '/community', index: '06', label: 'Community' },
  { path: '/about', index: '07', label: 'About' },
  { path: '/contact', index: '08', label: 'Contact' },
];

export default function PageSequenceNav({ theme }: PageSequenceNavProps) {
  const pathname = usePathname();
  const isDark = theme === 'dark';

  const currentIdx = Math.max(
    0,
    pageSequence.findIndex((p) => p.path === pathname)
  );
  const current = pageSequence[currentIdx];
  const prev = currentIdx > 0 ? pageSequence[currentIdx - 1] : null;
  const next =
    currentIdx < pageSequence.length - 1 ? pageSequence[currentIdx + 1] : null;

  return (
    <section
      aria-label="Navegação sequencial entre páginas"
      className={`border-t transition-colors duration-200 ${
        isDark
          ? 'border-white/10 bg-[#0D1627] text-white'
          : 'border-slate-200 bg-white text-[#0B1220]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="md:w-1/3">
          {prev ? (
            <Link
              href={prev.path}
              className={`group inline-flex items-center gap-3 text-sm transition ${
                isDark
                  ? 'text-white/65 hover:text-white'
                  : 'text-slate-600 hover:text-[#0B1220]'
              }`}
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-1" />
              <span>
                <span
                  className={`block font-mono text-[11px] tabular-nums ${
                    isDark ? 'text-white/40' : 'text-slate-400'
                  }`}
                >
                  Página anterior · {prev.index}
                </span>
                <span className="font-display font-semibold">{prev.label}</span>
              </span>
            </Link>
          ) : (
            <span
              className={`font-mono text-xs tabular-nums ${
                isDark ? 'text-white/35' : 'text-slate-400'
              }`}
            >
              01 / 08 · Ponto de entrada
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 md:w-1/3">
          {pageSequence.map((step) => {
            const isCurrent = step.path === current.path;
            return (
              <Link
                key={step.path}
                href={step.path}
                title={`${step.index}. ${step.label}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium tabular-nums transition ${
                  isCurrent
                    ? isDark
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#0B1220] text-white'
                    : isDark
                      ? 'text-white/45 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-[#0B1220]'
                }`}
              >
                {step.index}
              </Link>
            );
          })}
        </div>

        <div className="flex md:w-1/3 md:justify-end">
          <Link
            href={next ? next.path : '/'}
            className={`group inline-flex items-center gap-3 text-right text-sm transition ${
              isDark
                ? 'text-blue-300 hover:text-white'
                : 'text-blue-700 hover:text-[#0B1220]'
            }`}
          >
            <span>
              <span
                className={`block font-mono text-[11px] tabular-nums ${
                  isDark ? 'text-white/45' : 'text-slate-500'
                }`}
              >
                {next ? `Próxima página · ${next.index}` : 'Reiniciar sequência · 01'}
              </span>
              <span className="font-display font-semibold">
                {next ? next.label : 'Voltar ao Início'}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}