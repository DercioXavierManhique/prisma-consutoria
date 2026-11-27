'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BarChart3 } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';

type PracticeArea =
  | 'Financial Analytics'
  | 'Business Analytics'
  | 'Modelação Estatística'
  | 'Estudo Sectorial';

type HorizonOption = '4–6 semanas' | '8–12 semanas' | 'Contínuo';

const practices: {
  number: string;
  title: string;
  description: string;
  targetArea: PracticeArea;
}[] = [
  {
    number: '01',
    title: 'Data Analysis & Engenharia Estatística',
    description:
      'Estruturação de bases de dados, limpeza, tratamento de séries temporais e análise exploratória rigorosa para transformar dados brutos em evidência operacional.',
    targetArea: 'Estudo Sectorial',
  },
  {
    number: '02',
    title: 'Financial Analytics',
    description:
      'Modelos de risco de crédito, projecção de fluxos de caixa, avaliação de projectos e análise de sensibilidade financeira.',
    targetArea: 'Financial Analytics',
  },
  {
    number: '03',
    title: 'Business Analytics',
    description:
      'Desenho de indicadores de desempenho, segmentação estatística de clientes, previsão de procura e apoio analítico à decisão executiva.',
    targetArea: 'Business Analytics',
  },
  {
    number: '04',
    title: 'Soluções Estatísticas à Medida',
    description:
      'Desenvolvimento de pipelines reproduzíveis em R e Python, dashboards analíticos e modelos preditivos adaptados ao contexto da organização.',
    targetArea: 'Modelação Estatística',
  },
];

const scopeRecommendations: Record<
  PracticeArea,
  { methodology: string; deliverables: string[] }
> = {
  'Financial Analytics': {
    methodology:
      'Simulação estocástica de Monte Carlo, testes de stress sobre variáveis macroeconómicas e modelação de sensibilidade.',
    deliverables: [
      'Modelo financeiro auditável e documentado',
      'Matriz de risco, sensibilidade e cenários',
      'Relatório executivo de suporte à decisão',
    ],
  },
  'Business Analytics': {
    methodology:
      'Análise multivariada, decomposição de drivers comerciais e desenho de arquitectura de KPIs com validação histórica.',
    deliverables: [
      'Diagnóstico quantitativo de desempenho',
      'Painel de indicadores e regras de cálculo',
      'Plano de monitorização analítica',
    ],
  },
  'Modelação Estatística': {
    methodology:
      'Estimação econométrica ou modelos preditivos em Python/R com validação cruzada fora da amostra e documentação técnica.',
    deliverables: [
      'Pipeline reproduzível em R ou Python',
      'Relatório de calibração e métricas de erro',
      'Transferência técnica para a equipa interna',
    ],
  },
  'Estudo Sectorial': {
    methodology:
      'Integração de séries macroeconómicas, benchmarking competitivo e análise estrutural da cadeia de valor.',
    deliverables: [
      'Nota macro-sectorial com projecções',
      'Base de dados estruturada de referência',
      'Apresentação executiva para liderança',
    ],
  },
};

export default function ConsultingPage() {
  const [selectedArea, setSelectedArea] =
    useState<PracticeArea>('Financial Analytics');
  const [selectedHorizon, setSelectedHorizon] =
    useState<HorizonOption>('8–12 semanas');

  const recommendation = scopeRecommendations[selectedArea];

  const handleSelectPractice = (area: PracticeArea) => {
    setSelectedArea(area);
    document.getElementById('scope-builder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SiteShell theme="light">
      <div className="bg-[#F8FAFC] text-[#0B1220]">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:items-stretch lg:py-20">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-700">
                Prisma Consulting
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#0B1220] text-balance sm:text-5xl">
                Soluções analíticas e estatísticas desenhadas para o seu desafio.
              </h1>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Trabalhamos lado a lado com instituições financeiras, empresas e
                organizações que precisam de rigor quantitativo para estruturar
                decisões complexas.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact?area=Consulting"
                  className="inline-flex items-center rounded-full bg-[#0B1220] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition hover:bg-slate-800"
                >
                  Agendar conversa inicial →
                </Link>
                <a
                  href="#scope-builder"
                  className="inline-flex items-center rounded-full border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-700 whitespace-nowrap transition hover:border-slate-900 hover:text-[#0B1220]"
                >
                  Configurar escopo
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                <BarChart3 className="h-12 w-12 text-blue-700" />
                <p className="mt-4 font-display text-base font-semibold text-[#0B1220]">
                  Prisma Quantitative Advisory
                </p>
                <p className="mt-2 max-w-sm text-xs leading-6 text-slate-600">
                  Modelação financeira, pipelines reproduzíveis em R/Python e
                  suporte analítico à tomada de decisão executiva.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-blue-700">
              Áreas de Prática
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1220]">
              Do diagnóstico de dados à modelação aplicada
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {practices.map((item) => {
              const isSelected = selectedArea === item.targetArea;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => handleSelectPractice(item.targetArea)}
                  className={`group rounded-2xl border p-7 text-left transition ${
                    isSelected
                      ? 'border-[#0B1220] bg-white'
                      : 'border-slate-200 bg-white hover:border-blue-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-xs font-medium text-blue-700 opacity-80 transition group-hover:translate-x-0.5">
                      Configurar escopo →
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0B1220]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section id="scope-builder" className="mx-auto max-w-7xl px-6 pb-20">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="border-b border-slate-200 pb-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-blue-700">
                Estruturação de Projecto
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1220] sm:text-3xl">
                Simulador de Escopo Analítico
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Seleccione a área e o horizonte pretendido para visualizar os
                entregáveis típicos de um projecto com o Prisma.
              </p>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] text-slate-500">
                    1. Frente de Actuação
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(Object.keys(scopeRecommendations) as PracticeArea[]).map(
                      (area) => (
                        <button
                          key={area}
                          type="button"
                          onClick={() => setSelectedArea(area)}
                          className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                            selectedArea === area
                              ? 'border-[#0B1220] bg-[#0B1220] text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          {area}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] text-slate-500">
                    2. Horizonte Estimado
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(['4–6 semanas', '8–12 semanas', 'Contínuo'] as HorizonOption[]).map(
                      (horizon) => (
                        <button
                          key={horizon}
                          type="button"
                          onClick={() => setSelectedHorizon(horizon)}
                          className={`rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition ${
                            selectedHorizon === horizon
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          {horizon}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-7 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                    <h3 className="font-display text-lg font-semibold text-[#0B1220]">
                      {selectedArea}
                    </h3>
                    <span className="font-mono text-xs font-medium text-blue-700">
                      Horizonte: {selectedHorizon}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold text-slate-500">
                      Abordagem Metodológica
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {recommendation.methodology}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold text-slate-500">
                      Entregáveis Principais
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#0B1220]">
                      {recommendation.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5">
                          <span className="font-mono text-blue-700">—</span>
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                  <span className="text-xs text-slate-500">
                    Proposta adaptada após reunião de levantamento técnico.
                  </span>
                  <Link
                    href={`/contact?area=${encodeURIComponent(selectedArea)}`}
                    className="inline-flex items-center rounded-full bg-[#0B1220] px-6 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition hover:bg-slate-800"
                  >
                    Solicitar proposta →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}