'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import { researchCatalog, ResearchItem } from '@/lib/prismaData';

const categories = [
  'Todos',
  'Research Papers',
  'Market Reports',
  'Data Library',
] as const;

type CategoryFilter = (typeof categories)[number];

function ResearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category');
  const validInitial: CategoryFilter = categories.includes(
    initialCat as CategoryFilter
  )
    ? (initialCat as CategoryFilter)
    : 'Todos';

  const [category, setCategory] = useState<CategoryFilter>(validInitial);
  const [query, setQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<ResearchItem | null>(null);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && categories.includes(param as CategoryFilter)) {
      setCategory(param as CategoryFilter);
    }
  }, [searchParams]);

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    if (next === 'Todos') {
      router.replace('/research', { scroll: false });
    } else {
      router.replace(`/research?category=${encodeURIComponent(next)}`, {
        scroll: false,
      });
    }
  };

  const filtered = researchCatalog.filter((item) => {
    const matchesCat = category === 'Todos' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.abstract.toLowerCase().includes(q) ||
      item.sector.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-[#F8FAFC] text-[#0B1220]">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <p className="text-xs font-semibold tracking-[0.2em] text-blue-700">
            Research & Insights
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#0B1220] text-balance sm:text-5xl">
            Publicações científicas, relatórios de mercado e biblioteca de dados.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Repositório institucional de investigação aplicada, notas técnicas e
            séries estatísticas harmonizadas para apoiar académicos, analistas e
            decisores.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filtrar publicações por categoria"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  category === cat
                    ? 'bg-[#0B1220] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1220]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar título, código ou tema..."
              aria-label="Pesquisar publicações"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B1220] placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#0B1220]">
              Nenhum documento corresponde à pesquisa.
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Tente limpar os filtros ou utilizar outro termo técnico.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('Todos');
              }}
              className="mt-5 rounded-full bg-[#0B1220] px-5 py-2 text-xs font-semibold text-white"
            >
              Repor filtros
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {filtered.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-blue-500/40 md:flex-row md:items-center"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">
                      {doc.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">
                      {doc.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{doc.date}</span>
                  </div>

                  <h2 className="mt-2.5 font-display text-xl font-semibold text-[#0B1220]">
                    {doc.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-7 text-slate-600">
                    {doc.abstract}
                  </p>

                  {doc.variablesCount && (
                    <p className="mt-2 font-mono text-xs text-slate-500">
                      Estrutura: {doc.variablesCount}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedDoc(doc)}
                    className="inline-flex items-center rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-[#0B1220] whitespace-nowrap transition hover:border-[#0B1220] hover:bg-slate-50"
                  >
                    Ler documento →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {selectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-700">
                  {selectedDoc.code} · {selectedDoc.category} · {selectedDoc.date}
                </p>
                <h2
                  id="research-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#0B1220]"
                >
                  {selectedDoc.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Autoria: {selectedDoc.authors}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                aria-label="Fechar documento"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-500">
                  Resumo
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  {selectedDoc.abstract}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-500">
                  Nota Metodológica
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  {selectedDoc.methodology}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-500">
                  Principais Conclusões
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[#0B1220]">
                  {selectedDoc.findings.map((finding) => (
                    <li key={finding} className="flex gap-2.5">
                      <span className="font-mono text-blue-700">—</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <span className="font-mono text-[11px] text-slate-400">
                Citação sugerida: PRISMA ({selectedDoc.date}), {selectedDoc.code}
              </span>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Fechar
                </button>
                <Link
                  href="/contact?area=Research%20%26%20Dados"
                  className="rounded-lg bg-[#0B1220] px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Solicitar conjunto de dados
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResearchPage() {
  return (
    <SiteShell theme="light">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-20 text-sm text-slate-500">
            A carregar biblioteca de investigação...
          </div>
        }
      >
        <ResearchContent />
      </Suspense>
    </SiteShell>
  );
}