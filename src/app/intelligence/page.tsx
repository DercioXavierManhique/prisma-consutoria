'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import {
  macroIndicators,
  sectorBriefs,
  SectorBrief,
} from '@/lib/prismaData';

const sectorTabs = [
  'Todos',
  'Economia',
  'Finanças',
  'Agricultura',
  'Energia',
  'Telecomunicações',
] as const;

type SectorFilter = (typeof sectorTabs)[number];

function IntelligenceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialParam = searchParams.get('sector');
  const validInitial: SectorFilter = sectorTabs.includes(
    initialParam as SectorFilter
  )
    ? (initialParam as SectorFilter)
    : 'Todos';

  const [selectedSector, setSelectedSector] =
    useState<SectorFilter>(validInitial);
  const [activeBrief, setActiveBrief] = useState<SectorBrief | null>(null);

  useEffect(() => {
    const param = searchParams.get('sector');
    if (param && sectorTabs.includes(param as SectorFilter)) {
      setSelectedSector(param as SectorFilter);
    }
  }, [searchParams]);

  const handleSectorChange = (sector: SectorFilter) => {
    setSelectedSector(sector);
    if (sector === 'Todos') {
      router.replace('/intelligence', { scroll: false });
    } else {
      router.replace(`/intelligence?sector=${encodeURIComponent(sector)}`, {
        scroll: false,
      });
    }
  };

  const filteredBriefs =
    selectedSector === 'Todos'
      ? sectorBriefs
      : sectorBriefs.filter((b) => b.sector === selectedSector);

  return (
    <div className="bg-[#F8FAFC] text-[#0B1220]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-700">
            Market Intelligence
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#0B1220] text-balance sm:text-5xl">
            Informação económica e estudos sectoriais para decisões estratégicas.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Monitorizamos variáveis macroeconómicas, cadeias produtivas e
            tendências estruturais para transformar dados dispersos em
            conhecimento estruturado.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {macroIndicators.map((ind) => (
              <div
                key={ind.label}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <p className="text-xs font-medium text-slate-500">{ind.label}</p>
                <p className="mt-2 font-mono text-2xl font-bold text-[#0B1220] tabular-nums">
                  {ind.value}
                </p>
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className="font-mono font-medium text-blue-700 tabular-nums">
                    {ind.delta}
                  </span>
                  <span className="text-slate-400">{ind.context}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0B1220]">
              Notas e Estudos Sectoriais
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Seleccione um sector para filtrar ou abra qualquer nota para ler os
              factores determinantes e riscos.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar estudos por sector"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            {sectorTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selectedSector === tab}
                onClick={() => handleSectorChange(tab)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedSector === tab
                    ? 'bg-[#0B1220] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1220]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBriefs.map((brief) => (
            <article
              key={brief.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition duration-200 hover:border-blue-500/40"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="font-semibold text-blue-700">{brief.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{brief.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>Horizonte {brief.horizon}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#0B1220]">
                  {brief.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {brief.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-500">
                    {brief.keyMetricLabel}
                  </span>
                  <span className="font-mono text-lg font-bold text-[#0B1220] tabular-nums">
                    {brief.keyMetricValue}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveBrief(brief)}
                  className="mt-5 inline-flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-[#0B1220] transition hover:border-[#0B1220] hover:bg-slate-50"
                >
                  Ler síntese executiva
                  <ArrowUpRight className="h-4 w-4 text-blue-700" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#0B1220]">
              Necessita de um estudo de mercado ou inteligência competitiva à medida?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Produzimos análises sectoriais dedicadas com recolha primária e
              modelação econométrica.
            </p>
          </div>
          <Link
            href="/contact?area=Market%20Intelligence"
            className="inline-flex shrink-0 items-center rounded-full bg-[#0B1220] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition hover:bg-slate-800"
          >
            Encomendar estudo →
          </Link>
        </div>
      </section>

      {activeBrief && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveBrief(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold text-blue-700">
                  {activeBrief.sector} · {activeBrief.period} · Horizonte{' '}
                  {activeBrief.horizon}
                </p>
                <h2
                  id="brief-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#0B1220]"
                >
                  {activeBrief.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                aria-label="Fechar síntese executiva"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-500">
                  Resumo Analítico
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  {activeBrief.summary}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-500">
                    Principais Determinantes
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                    {activeBrief.drivers.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span className="font-mono text-blue-700">·</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-500">
                    Factores de Risco
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                    {activeBrief.risks.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="font-mono text-amber-600">·</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  Perspectiva Prisma
                </p>
                <p className="mt-1.5 text-sm leading-6 text-[#0B1220]">
                  {activeBrief.outlook}
                </p>
              </div>
            </div>

            <div className="mt-7 flex justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Fechar
              </button>
              <Link
                href="/contact?area=Market%20Intelligence"
                className="rounded-lg bg-[#0B1220] px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Solicitar relatório completo
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function IntelligencePage() {
  return (
    <SiteShell theme="light">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 text-sm text-slate-500">
            A carregar inteligência de mercado...
          </div>
        }
      >
        <IntelligenceContent />
      </Suspense>
    </SiteShell>
  );
}