import Link from 'next/link';
import { Layers } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import { aboutPillars, roadmapPhases } from '@/lib/prismaData';

const fiveAreas = [
  {
    title: '1. Investment Research & Analytics',
    summary:
      'Análise e avaliação de activos financeiros, risco e retorno, carteiras de investimento e modelos quantitativos.',
    href: '/investment',
  },
  {
    title: '2. Market Intelligence',
    summary:
      'Análise macroeconómica, estudos sectoriais, tendências e Business Intelligence para decisões estratégicas.',
    href: '/intelligence',
  },
  {
    title: '3. Consulting',
    summary:
      'Consultoria financeira e analítica, análise de dados e desenvolvimento de soluções estatísticas para clientes.',
    href: '/consulting',
  },
  {
    title: '4. Research',
    summary:
      'Publicação de estudos e relatórios, investigação científica, análise estatística e partilha de recursos.',
    href: '/research',
  },
  {
    title: '5. Community & Prisma Lab',
    summary:
      'Discussões, grupos temáticos, partilha de conhecimento e ambiente futuro de computação em Python e R.',
    href: '/community',
  },
];

export default function AboutPage() {
  const pillarRoutes = ['/investment', '/intelligence', '/consulting', '/research'];
  const phaseRoutes = [
    '/',
    '/about',
    '/community',
    '/contact',
    '/community?tab=groups',
    '/consulting',
    '/community?tab=lab',
    '/contact',
  ];

  return (
    <SiteShell theme="light">
      <div className="bg-[#F8FAFC] text-[#0B1220]">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:items-stretch lg:py-20">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-700">
                Sobre o Prisma · Consultoria & Análise
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#0B1220] text-balance sm:text-5xl">
                A análise quantitativa como instrumento de decisão e transformação.
              </h1>
              <p className="mt-6 text-base leading-8 text-slate-600">
                O Prisma é um projecto empresarial e tecnológico de consultoria e
                análise, orientado para a utilização de métodos quantitativos,
                estatísticos e financeiros na produção de conhecimento e apoio à
                tomada de decisões.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                O nosso princípio orientador é claro: o Prisma não é apenas uma
                rede social financeira nem apenas um website institucional de
                consultoria. Combina investigação económica e financeira, serviços
                especializados, ferramentas analíticas e colaboração técnica.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                <Layers className="h-12 w-12 text-blue-700" />
                <p className="mt-4 font-display text-base font-semibold text-[#0B1220]">
                  Prisma Research & Analytics
                </p>
                <p className="mt-2 max-w-xs text-xs leading-6 text-slate-600">
                  Arquitectura integrada de investigação, consultoria estatística e
                  colaboração quantitativa.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="font-display text-2xl font-semibold text-[#0B1220] sm:text-3xl">
            Pilares metodológicos
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPillars.map((pillar, i) => (
              <Link
                key={pillar.name}
                href={pillarRoutes[i] ?? '/about'}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="text-xs text-blue-700 opacity-70 transition group-hover:translate-x-0.5 group-hover:opacity-100">
                    →
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-[#0B1220]">
                  {pillar.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {pillar.role}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {pillar.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-blue-700">
                Arquitectura da Organização
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1220]">
                Cinco frentes integradas de actuação
              </h2>
            </div>

            <div className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
              {fiveAreas.map((area) => (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group grid items-center gap-4 py-6 transition hover:bg-slate-50/70 md:grid-cols-12 md:px-4"
                >
                  <h3 className="font-display text-lg font-semibold text-[#0B1220] md:col-span-4">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-600 md:col-span-7">
                    {area.summary}
                  </p>
                  <span className="text-sm font-semibold text-blue-700 md:col-span-1 md:text-right">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-blue-700">
                Evolução da Plataforma
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1220]">
                Plano estruturado por fases
              </h2>
            </div>
            <Link
              href="/contact"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Falar com a equipa →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmapPhases.map((item, idx) => {
              const isActive = item.status === 'Em curso';
              return (
                <Link
                  key={item.phase}
                  href={phaseRoutes[idx] ?? '/about'}
                  className={`group rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:border-blue-500/40 ${
                    isActive
                      ? 'border-blue-600/30 bg-white'
                      : 'border-slate-200 bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-slate-500 tabular-nums">
                      Fase {item.phase}
                    </span>
                    <span
                      className={`font-medium ${
                        isActive ? 'text-blue-700' : 'text-slate-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold text-[#0B1220] group-hover:text-blue-700">
                    {item.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}