import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  MessagesSquare,
  UsersRound,
} from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import MarketChart from '@/components/ui/MarketChart';
import {
  aboutPillars,
  communityFeatures,
  services,
} from '@/lib/prismaData';

function ServiceGlyph({ symbol }: { symbol: string }) {
  if (symbol === 'diamond') return <span aria-hidden="true">◈</span>;
  if (symbol === 'concentric') return <span aria-hidden="true">◎</span>;
  if (symbol === 'triangle') return <span aria-hidden="true">△</span>;
  return <span aria-hidden="true">⌘</span>;
}

function CommunityIcon({
  type,
}: {
  type: 'messages-square' | 'users-round' | 'book-open' | 'code';
}) {
  const cls = 'h-6 w-6';
  if (type === 'messages-square') return <MessagesSquare className={cls} />;
  if (type === 'users-round') return <UsersRound className={cls} />;
  if (type === 'book-open') return <BookOpen className={cls} />;
  return <Code2 className={cls} />;
}

export default function HomePage() {
  const pillarRoutes = ['/investment', '/intelligence', '/consulting', '/research'];

  return (
    <SiteShell theme="dark">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-blue-600/12 blur-[120px]" />
          <div className="absolute -right-40 top-[30%] h-[480px] w-[480px] rounded-full bg-indigo-600/12 blur-[120px]" />
        </div>

        {/* HERO */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-14 lg:pb-28 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-blue-300">
                <span className="h-px w-8 bg-blue-400" />
                Data-Driven Investment Intelligence
              </p>

              <h1 className="font-display text-5xl font-bold leading-[1.06] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
                Innovate.
                <br />
                Transform.
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  Thrive.
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-white/65">
                Transformamos dados em conhecimento, investigação em estratégia e
                análise quantitativa em soluções para decisões mais fundamentadas.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/investment"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0B1220] whitespace-nowrap transition hover:bg-blue-100"
                >
                  Explorar áreas de actuação
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/85 whitespace-nowrap transition hover:border-white/50 hover:text-white"
                >
                  Conhecer o Prisma
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <MarketChart />
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-blue-300">
                O que fazemos · Áreas de Actuação
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                Serviços e capacidades analíticas
              </h2>
            </div>
            <Link
              href="/consulting"
              className="text-sm font-medium text-blue-300 whitespace-nowrap transition hover:text-white"
            >
              Ver consultoria especializada →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.number}
                href={service.route}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-400/35 hover:bg-white/[0.07]"
              >
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-600/20 text-3xl text-blue-300">
                    <ServiceGlyph symbol={service.symbol} />
                  </div>

                  <h3 className="mt-6 font-display text-lg font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {service.description}
                  </p>
                </div>

                <div>
                  <div className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                    {service.items.map((item) => (
                      <p key={item} className="text-xs text-white/50">
                        — {item}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-mono text-xs text-blue-300/80 tabular-nums">
                      {service.number}
                    </span>
                    <span className="text-blue-400 transition-transform duration-150 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-8 lg:col-span-1">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
                  Sobre o Prisma
                </p>

                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-balance">
                  A análise como instrumento de transformação.
                </h2>

                <p className="mt-5 text-sm leading-7 text-white/60">
                  O Prisma é uma estrutura de consultoria e análise dedicada à
                  investigação quantitativa, análise financeira e desenvolvimento
                  de soluções baseadas em dados.
                </p>
              </div>

              <Link
                href="/about"
                className="mt-8 inline-flex w-fit items-center gap-2 border-b border-blue-400/60 pb-1 text-sm font-medium text-blue-300 transition hover:border-white hover:text-white"
              >
                Arquitectura institucional →
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
              {aboutPillars.map((item, idx) => (
                <Link
                  key={item.name}
                  href={pillarRoutes[idx] ?? '/about'}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-0.5 hover:border-blue-400/35 hover:bg-white/[0.07]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-mono text-sm font-semibold text-white tabular-nums">
                      0{idx + 1}
                    </div>
                    <span className="text-sm text-blue-400 opacity-70 transition group-hover:translate-x-1 group-hover:opacity-100">
                      →
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-blue-300/80">{item.role}</p>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* INVESTMENT RESEARCH */}
        <section className="relative z-10 border-y border-white/10 bg-gradient-to-b from-blue-950/35 to-transparent py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
                Investment Research
              </p>

              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl">
                Compreender os mercados.
                <span className="text-blue-300"> Analisar o risco.</span>
              </h2>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-base leading-8 text-white/60">
                Desenvolvemos análises de activos, modelos quantitativos e estudos
                de risco e retorno. Aplicamos métodos estatísticos para compreender
                o comportamento dos mercados e apoiar decisões de investimento.
              </p>

              <Link
                href="/investment"
                className="mt-8 w-fit border-b border-blue-400 pb-1 text-sm font-medium text-blue-300 transition hover:text-white"
              >
                Explorar análise de investimento →
              </Link>
            </div>
          </div>
        </section>

        {/* MARKET INTELLIGENCE */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
                Market Intelligence
              </p>

              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl">
                Informação para compreender o mercado.
              </h2>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-base leading-8 text-white/60">
                Investigamos tendências económicas, dinâmicas sectoriais e
                informação de mercado. O nosso trabalho procura transformar
                informação dispersa em conhecimento estruturado e útil.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/75">
                {[
                  'Economia',
                  'Finanças',
                  'Agricultura',
                  'Energia',
                  'Telecomunicações',
                ].map((sector, index, arr) => (
                  <span key={sector} className="inline-flex items-center gap-4">
                    <Link
                      href={`/intelligence?sector=${encodeURIComponent(sector)}`}
                      className="border-b border-transparent py-0.5 transition hover:border-blue-400 hover:text-white"
                    >
                      {sector}
                    </Link>
                    {index < arr.length - 1 && (
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <Link
                href="/intelligence"
                className="mt-7 w-fit text-sm font-medium text-blue-300 transition hover:text-white"
              >
                Aceder aos estudos sectoriais →
              </Link>
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        <section className="relative z-10 border-y border-white/5 bg-white/[0.02] py-24">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
              Research & Insights
            </p>

            <div className="mt-5 grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl">
                  Conhecimento que gera perspectiva.
                </h2>

                <p className="mt-6 max-w-lg text-base leading-8 text-white/60">
                  Um espaço dedicado à investigação, publicação de estudos, análise
                  estatística e partilha de conhecimento.
                </p>

                <Link
                  href="/research"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-blue-300 transition hover:text-white"
                >
                  Abrir biblioteca de investigação →
                </Link>
              </div>

              <div className="space-y-1">
                {[
                  [
                    'Research Papers',
                    'Investigação aplicada e estudos científicos',
                    'Research Papers',
                  ],
                  [
                    'Market Reports',
                    'Relatórios técnicos e análise de mercado',
                    'Market Reports',
                  ],
                  [
                    'Data Library',
                    'Séries históricas e recursos para investigação',
                    'Data Library',
                  ],
                ].map(([title, description, category]) => (
                  <Link
                    key={title}
                    href={`/research?category=${encodeURIComponent(category)}`}
                    className="flex items-center justify-between rounded-lg border-b border-white/10 px-3 py-5 transition hover:bg-white/[0.05]"
                  >
                    <div>
                      <h3 className="font-display font-semibold text-white">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-white/55">{description}</p>
                    </div>
                    <span className="text-blue-400">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* COMMUNITY */}
        <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
          <div className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-[#101B30] p-8 sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-[100px]" />

            <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-blue-400" />
                  <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">
                    Prisma Community
                  </p>
                </div>

                <h2 className="max-w-xl font-display text-4xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-5xl">
                  Conhecimento que se constrói
                  <span className="text-blue-300"> em conjunto.</span>
                </h2>

                <p className="mt-6 max-w-lg text-sm leading-8 text-[#A9B7CC] sm:text-base">
                  Um espaço para investigadores, analistas, estudantes e
                  profissionais partilharem conhecimento, discutirem ideias e
                  desenvolverem projectos em conjunto.
                </p>

                <Link
                  href="/community"
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 whitespace-nowrap transition duration-200 hover:-translate-y-0.5 hover:bg-blue-500"
                >
                  Explorar a comunidade
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {communityFeatures.map((feature) => (
                  <Link
                    key={feature.title}
                    href={`/community?tab=${feature.id}`}
                    className="group rounded-2xl border border-white/10 bg-[#1B2B45] p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-[#203553]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                      <CommunityIcon type={feature.icon} />
                    </div>

                    <h3 className="mt-5 font-display font-semibold text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-[#A9B7CC]">
                      {feature.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Uma comunidade orientada para o conhecimento.
                </h3>
                <p className="mt-1 text-xs text-[#A9B7CC]">
                  Aprender, investigar, colaborar e desenvolver soluções.
                </p>
              </div>

              <span className="font-mono text-xs font-medium tracking-[0.14em] text-blue-300">
                Learn · Research · Collaborate
              </span>
            </div>
          </div>
        </section>

        {/* CONSULTING CTA */}
        <section className="relative z-10 px-6 pb-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142541] to-[#0B1220] p-10 sm:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

            <p className="relative text-xs font-semibold tracking-[0.2em] text-blue-300">
              Prisma Consulting
            </p>

            <h2 className="relative mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl">
              O seu desafio pode ser o ponto de partida para uma solução.
            </h2>

            <p className="relative mt-6 max-w-xl text-base leading-8 text-white/60">
              Trabalhamos com organizações, empresas e clientes que procuram
              soluções analíticas e conhecimento especializado.
            </p>

            <div className="relative mt-10 flex flex-wrap gap-4">
              <Link
                href="/consulting"
                className="inline-flex items-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0B1220] whitespace-nowrap transition hover:bg-blue-100"
              >
                Explorar consultoria →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white/85 whitespace-nowrap transition hover:border-white/50 hover:text-white"
              >
                Falar com o Prisma
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}