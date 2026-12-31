import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateOffers: () => void;
}

const NAV_LINKS = [
  { href: '#atividades', label: 'Atividades' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#versoes', label: 'Versões' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Navbar({ onNavigateOffers }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sky-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-[#0B4F9C] transition-opacity hover:opacity-85 sm:text-2xl"
        >
          Pequenos <span className="text-[#DB2777]">Gênios</span>
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 text-sm font-bold text-slate-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#0284C7] hover:underline hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onNavigateOffers}
            className="hidden min-h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-xl bg-[#0284C7] px-4 py-2 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0369A1] sm:inline-flex sm:items-center"
          >
            Ver versões
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-[#0B4F9C] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Menu móvel"
          className="border-t border-sky-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-bold text-slate-700 transition-colors hover:bg-sky-50 hover:text-[#0284C7]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigateOffers();
              }}
              className="mt-2 min-h-12 w-full cursor-pointer rounded-xl bg-[#0284C7] px-5 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#0369A1]"
            >
              Ver versões
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
