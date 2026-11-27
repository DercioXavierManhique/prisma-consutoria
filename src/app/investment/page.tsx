'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/layout/SiteShell';
import { portfolioProfiles, PortfolioProfile } from '@/lib/prismaData';

const methodologyAreas = [
  {
    index: '01',
    title: 'Análise e Avaliação de Activos',
    detail:
      'Modelos de avaliação intrínseca, múltiplos comparáveis ajustados ao risco de liquidez e análise de sensibilidade a taxas de desconto.',
    tools: 'Fluxos Descontados · Múltiplos Ajustados · Análise de Sensibilidade',
  },
  {
    index: '02',
    title: 'Risco, Volatilidade e Retorno',
    detail:
      'Estimação de Value-at-Risk (VaR), Expected Shortfall (CVaR), testes de stress históricos e decomposição factorial da variância.',
    tools: 'VaR / CVaR · Modelos GARCH · Testes de Stress',
  },
  {
    index: '03',
    title: 'Construção de Carteiras',
    detail:
      'Optimização robusta de Markowitz e Black-Litterman com regularização de covariâncias e limites de concentração sectorial.',
    tools: 'Markowitz · Black-Litterman · Shrinkage Ledoit-Wolf',
  },
  {
    index: '04',
    title: 'Modelos Estatísticos & Quantitativos',
    detail:
      'Séries temporais multivariadas, filtragem de regimes de mercado e validação sistemática fora da amostra (walk-forward).',
    tools: 'VAR / ARIMA · Walk-Forward · Python & R',
  },
];

export default function InvestmentPage() {
  const [selectedId, setSelectedId] = useState<PortfolioProfile['id']>('balanced');
  const [activeMethodIdx, setActiveMethodIdx] = useState<string>('01');
  const active =
    portfolioProfiles.find((p) => p.id === selectedId) ?? portfolioProfiles[1];

  const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL'];
  const allVals = [...active.curveModel, ...active.curveBenchmark];
  const minVal = Math.min(...allVals) - 2;
  const maxVal = Math.max(...allVals) + 2;

  const width = 520;
  const height = 210;
  const padX = 16;
  const padY = 20;

  const buildPath = (series: number[]) =>
    series
      .map((val, i) => {
        const x = padX + (i / (series.length - 1)) * (width - padX * 2);
        const y =
          height -
          padY -
          ((val - minVal) / (maxVal - minVal || 1)) * (height - padY * 2);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <SiteShell theme="dark">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
            Investment Research & Analytics
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
            Análise quantitativa de activos, risco e carteiras de investimento.
          </h1>
          <p className="mt-5 text-base leading-8 text-white/65">
            Aplicamos métodos estatísticos, econométricos e de optimização para
            avaliar o comportamento de activos financeiros, medir o risco real de
            exposição e estruturar estratégias fundamentadas em dados.
          </p>
        </div>

        <section className="mt-14 rounded-3xl border border-white/10 bg-[#111D31]/90 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-blue-300">
                Simulador Analítico · Perfis de Carteira (Ilustrativo)
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                {active.name}
              </h2>
              <p className="mt-1 text-sm text-white/55">{active.subtitle}</p>
            </div>

            <div
              role="tablist"
              aria-label="Seleccionar perfil de carteira"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1.5"
            >
              {portfolioProfiles.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedId === profile.id}
                  onClick={() => setSelectedId(profile.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedId === profile.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {profile.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'Retorno Esperado', value: active.expectedReturn, accent: 'text-emerald-400' },
              { label: 'Volatilidade Anual', value: active.volatility, accent: 'text-white' },
              { label: 'Rácio de Sharpe', value: active.sharpeRatio, accent: 'text-blue-300' },
              { label: 'VaR Mensal (95%)', value: active.var95, accent: 'text-amber-300' },
              { label: 'Drawdown Máximo', value: active.maxDrawdown, accent: 'text-rose-300' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="text-xs text-white/50">{kpi.label}</p>
                <p className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${kpi.accent}`}>
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Trajectória Cumulativa Base 100
                  </h3>
                  <p className="text-xs text-white/45">
                    Modelo Quantitativo Prisma vs. Referência Passiva
                  </p>
                </div>
                <div className="flex items-center gap-5 text-xs">
                  <span className="inline-flex items-center gap-2 text-blue-300">
                    <span className="h-0.5 w-4 bg-blue-400" />
                    Carteira Modelo
                  </span>
                  <span className="inline-flex items-center gap-2 text-white/55">
                    <span className="h-0.5 w-4 border-t border-dashed border-white/60" />
                    Benchmark
                  </span>
                </div>
              </div>

              <div className="mt-6 h-56 w-full">
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  className="h-full w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  {[35, 80, 125, 170].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2={width}
                      y2={y}
                      stroke="white"
                      strokeOpacity="0.08"
                      strokeDasharray="4 5"
                    />
                  ))}
                  <path
                    d={buildPath(active.curveBenchmark)}
                    fill="none"
                    stroke="#94A3B8"
                    strokeOpacity="0.55"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                  <path
                    d={buildPath(active.curveModel)}
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mt-3 flex justify-between font-mono text-[11px] text-white/45 tabular-nums">
                {months.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Alocação e Contribuição de Risco
                </h3>
                <p className="mt-1 text-xs text-white/45">
                  Distribuição de capital vs. peso na variância total
                </p>

                <div className="mt-6 space-y-5">
                  {active.allocations.map((row) => (
                    <div key={row.asset}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white/85">{row.asset}</span>
                        <span className="font-mono text-white/65 tabular-nums">
                          {row.weight}% capital · {row.riskContribution}% risco
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                          style={{ width: `${row.weight}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 text-[11px] leading-5 text-white/40">
                Nota metodológica: parâmetros estimados com dados sintéticos para
                demonstração da arquitectura analítica do Prisma.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-blue-300">
                Capacidades Técnicas
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                Frentes de investigação financeira
              </h2>
            </div>
            <Link
              href="/contact?area=Investment%20Research"
              className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition hover:border-white/50"
            >
              Solicitar estudo de carteira →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {methodologyAreas.map((area) => {
              const isSelected = activeMethodIdx === area.index;
              return (
                <button
                  key={area.index}
                  type="button"
                  onClick={() => setActiveMethodIdx(area.index)}
                  aria-pressed={isSelected}
                  className={`rounded-2xl border p-7 text-left transition ${
                    isSelected
                      ? 'border-blue-400/50 bg-[#111D31]'
                      : 'border-white/10 bg-white/[0.03] hover:border-blue-400/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-blue-300 tabular-nums">
                      {area.index}
                    </span>
                    <span className="text-xs text-white/45">
                      {isSelected ? 'Seleccionado' : 'Ver instrumentos'}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {area.detail}
                  </p>
                  {isSelected && (
                    <p className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-blue-300">
                      {area.tools}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}