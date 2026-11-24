import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, Phone } from 'lucide-react';

interface HeaderProps {
  isSubpage?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isSubpage = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg py-3'
          : 'bg-gradient-to-b from-slate-950/90 to-transparent py-5'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-slate-950 focus:p-3 focus:text-white"
      >
        Ir para o conteúdo
      </a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo / Brand */}
          <a
            href="/"
            className="flex shrink-0 items-center gap-3 whitespace-nowrap group focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg p-1"
            aria-label="ACEFF Futsal - Página Inicial"
          >
            <img
              src="/images/brand/logo.webp"
              alt="Escudo Oficial ACEFF Futsal"
              className="w-10 h-10 object-contain rounded-full border border-amber-500/30 group-hover:border-amber-500 transition-colors"
            />
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-wider text-slate-100 group-hover:text-amber-500 transition-colors uppercase">
                ACEFF <span className="text-amber-500 font-bold">FUTSAL</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">
                Toledo • Paraná
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-3.5 2xl:gap-6 whitespace-nowrap"
            aria-label="Navegação Principal"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase font-bold tracking-wider text-slate-300 hover:text-amber-400 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex shrink-0 items-center gap-4 whitespace-nowrap">
            <a
              href={isSubpage ? '/#matricula' : '#matricula'}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-lg shadow-red-900/30 hover:shadow-amber-500/20 transform hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <span>Quero Fazer Parte</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButton}
            type="button"
            className="xl:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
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
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          className="xl:hidden fixed inset-x-0 top-[65px] max-h-[calc(100dvh-65px)] overflow-y-auto bg-slate-950/98 backdrop-blur-xl border-b border-slate-800 px-6 py-6 shadow-2xl animate-in slide-in-from-top-4 duration-200"
          id="mobile-menu"
        >
          <nav className="flex flex-col gap-3" aria-label="Navegação Mobile">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm uppercase font-bold tracking-wider text-slate-200 hover:text-amber-400 py-2 border-b border-slate-900/80 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={isSubpage ? '/#matricula' : '#matricula'}
              className="mt-4 flex items-center justify-center gap-2 w-full bg-gradient-to-r from-red-700 to-amber-600 text-white font-black text-sm uppercase py-3 rounded-lg shadow-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Phone className="w-4 h-4" />
              <span>Quero Fazer Parte</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
