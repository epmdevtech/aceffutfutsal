import React, { useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  isSubpage?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isSubpage = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { label: 'Início', href: isSubpage ? '/#hero' : '#hero' },
    { label: 'A ACEFF', href: isSubpage ? '/#sobre' : '#sobre' },
    { label: 'Formação', href: isSubpage ? '/#formacao' : '#formacao' },
    { label: 'Categorias', href: isSubpage ? '/#categorias' : '#categorias' },
    { label: 'Competições', href: '/campeonatos' },
    { label: 'Notícias', href: '/noticias' },
    { label: 'Galeria', href: isSubpage ? '/#galeria' : '#galeria' },
    {
      label: 'Patrocinadores',
      href: isSubpage ? '/#patrocinadores' : '#patrocinadores'
    },
    {
      label: 'Localização',
      href: isSubpage ? '/#localizacao' : '#localizacao'
    },
    { label: 'Contato', href: isSubpage ? '/#matricula' : '#matricula' }
  ];

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      className="theme-dark fixed inset-x-0 top-0 z-50 border-b border-line bg-background py-3 text-foreground"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-3 focus:text-foreground"
      >
        Ir para o conteúdo
      </a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <a
            href="/"
            className="flex shrink-0 items-center gap-3 whitespace-nowrap group rounded-lg p-1"
          >
            <img
              src="/images/brand/logo.webp"
              alt=""
              className="w-10 h-10 object-contain rounded-panel border border-line group-hover:border-field transition-colors"
            />
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-wider text-foreground group-hover:text-accent-hover transition-colors uppercase">
                ACEFF <span className="text-accent font-bold">FUTSAL</span>
              </span>
              <span className="text-[10px] text-muted font-medium tracking-widest uppercase">
                Toledo • Paraná
              </span>
            </div>
            <span className="sr-only">Página inicial</span>
          </a>

          <nav
            className="hidden xl:flex items-center gap-3.5 2xl:gap-6 whitespace-nowrap"
            aria-label="Navegação Principal"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-control py-2 text-xs font-semibold text-muted hover:text-foreground hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex shrink-0 items-center gap-4 whitespace-nowrap">
            <a
              href={isSubpage ? '/#matricula' : '#matricula'}
              className="action-primary px-4 py-2 text-xs"
            >
              <span>Informações sobre matrículas</span>
            </a>
          </div>

          <button
            ref={menuButton}
            type="button"
            className="xl:hidden size-11 rounded-control border border-field grid place-items-center text-foreground hover:bg-surface"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-controls={isMobileMenuOpen ? 'mobile-menu' : undefined}
            aria-expanded={isMobileMenuOpen}
            aria-label={
              isMobileMenuOpen
                ? 'Fechar menu de navegação'
                : 'Abrir menu de navegação'
            }
          >
            {isMobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="xl:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-background border-b border-line px-6 py-4"
          id="mobile-menu"
        >
          <nav className="flex flex-col gap-3" aria-label="Navegação Mobile">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm uppercase font-bold tracking-wider text-foreground hover:underline py-2 border-b border-line transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={isSubpage ? '/#matricula' : '#matricula'}
              className="action-primary mt-4 w-full px-4 py-2 text-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>Informações sobre matrículas</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
