import Link from 'next/link';
import PrismaLogo from '@/components/ui/PrismaLogo';

interface FooterProps {
  theme: 'dark' | 'light';
}

export default function Footer({ theme }: FooterProps) {
  const isDark = theme === 'dark';

  return (
    <footer
      id="contact"
      className={`relative z-10 border-t transition-colors duration-200 ${
        isDark
          ? 'border-white/10 bg-[#0B1220] text-white'
          : 'border-slate-200 bg-slate-50 text-[#0B1220]'
      }`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <PrismaLogo size={42} />
            <div>
              <span className="font-display text-xl font-bold tracking-[0.15em]">
                PRISMA
              </span>
              <span
                className={`block text-[10px] tracking-[0.22em] ${
                  isDark ? 'text-blue-300/80' : 'text-blue-700'
                }`}
              >
                CONSULTORIA & ANÁLISE
              </span>
            </div>
          </Link>

          <p
            className={`mt-6 max-w-sm text-sm leading-7 ${
              isDark ? 'text-white/55' : 'text-slate-600'
            }`}
          >
            Inteligência quantitativa, investigação e soluções analíticas baseadas
            em dados para decisões fundamentadas.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-4">
          <div>
            <p
              className={`text-xs font-semibold tracking-[0.14em] ${
                isDark ? 'text-white/45' : 'text-slate-500'
              }`}
            >
              Áreas
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['Investment Research', '/investment'],
                ['Market Intelligence', '/intelligence'],
                ['Consulting', '/consulting'],
                ['Research & Data', '/research'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={
                      isDark
                        ? 'text-white/70 transition hover:text-white'
                        : 'text-slate-600 transition hover:text-[#0B1220]'
                    }
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              className={`text-xs font-semibold tracking-[0.14em] ${
                isDark ? 'text-white/45' : 'text-slate-500'
              }`}
            >
              Plataforma
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['Início', '/'],
                ['Community & Lab', '/community'],
                ['Sobre o Prisma', '/about'],
                ['Contactar', '/contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={
                      isDark
                        ? 'text-white/70 transition hover:text-white'
                        : 'text-slate-600 transition hover:text-[#0B1220]'
                    }
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-3 md:text-right">
          <p className="font-semibold">Contactar o Prisma</p>
          <p
            className={`mt-3 text-sm leading-6 ${
              isDark ? 'text-white/55' : 'text-slate-600'
            }`}
          >
            Para pedidos de consultoria, investigação e parcerias institucionais.
          </p>
          <div className="mt-5 flex flex-col gap-2 md:items-end">
            <Link
              href="/contact"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition ${
                isDark
                  ? 'text-blue-400 hover:text-blue-300'
                  : 'text-blue-600 hover:text-blue-700'
              }`}
            >
              Enviar uma mensagem →
            </Link>
            <a
              href="mailto:contacto@prisma.co.mz"
              className={`text-xs ${
                isDark
                  ? 'text-white/45 hover:text-white/75'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              contacto@prisma.co.mz
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-t px-6 py-6 text-center text-xs ${
          isDark
            ? 'border-white/10 text-white/35'
            : 'border-slate-200 text-slate-500'
        }`}
      >
        © {new Date().getFullYear()} Prisma — Consultoria & Análise. Todos os direitos reservados.
      </div>
    </footer>
  );
}