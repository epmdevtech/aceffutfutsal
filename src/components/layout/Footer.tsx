import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="theme-dark bg-background border-t border-line text-muted pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-line">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/brand/logo.webp"
                alt="Escudo Oficial Aceffut"
                className="w-12 h-12 object-contain rounded-panel border border-line"
              />
              <div>
                <span className="font-black text-xl tracking-wider text-foreground uppercase">
                  Aceffut
                </span>
                <p className="text-xs text-muted font-medium tracking-wider uppercase">
                  Toledo • Paraná
                </p>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Formação esportiva pelo futsal em Toledo, Paraná.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/aceffutfutsal/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-surface border border-line text-accent hover:text-accent-hover hover:bg-accent-soft transition-colors"
                aria-label="Perfil Oficial no Instagram @aceffutfutsal"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-foreground font-bold text-sm uppercase tracking-wider mb-4">
              Navegação
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/#hero"
                  className="hover:text-accent-hover transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="/#sobre"
                  className="hover:text-accent-hover transition-colors"
                >
                  A Aceffut e Fundadores
                </a>
              </li>
              <li>
                <a
                  href="/#formacao"
                  className="hover:text-accent-hover transition-colors"
                >
                  Metodologia e Valores
                </a>
              </li>
              <li>
                <a
                  href="/#categorias"
                  className="hover:text-accent-hover transition-colors"
                >
                  Categorias de Formação
                </a>
              </li>
              {__TEAM_PRESENTATION__.profiles.length > 0 && (
                <li>
                  <a
                    href="/#equipe"
                    className="hover:text-accent-hover transition-colors"
                  >
                    Equipe
                  </a>
                </li>
              )}
              <li>
                <a
                  href="/noticias"
                  className="hover:text-accent-hover transition-colors"
                >
                  Notícias e Comunicados
                </a>
              </li>
              <li>
                <a
                  href="/#galeria"
                  className="hover:text-accent-hover transition-colors"
                >
                  Galeria de Fotos
                </a>
              </li>
            </ul>
          </div>

          {/* Institutional Contacts */}
          <div>
            <h2 className="text-foreground font-bold text-sm uppercase tracking-wider mb-4">
              Localização e Contato
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>
                  Av. Egydio Gerônymo Munaretto, 4000
                  <br />
                  Jardim Panorama, Toledo – PR
                  <br />
                  CEP 85911-000, Brasil
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="/#matricula" className="hover:text-accent-hover">
                  Canal de atendimento
                </a>
              </li>
            </ul>
          </div>

          {/* Disclaimer & Transparency */}
          <div>
            <h2 className="text-foreground font-bold text-sm uppercase tracking-wider mb-4">
              Transparência
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Este site institucional é uma proposta comercial e de presença
              digital desenvolvida para a <strong>Aceffut</strong>. Horários,
              vagas e dados específicos estão sujeitos a confirmação direta com
              a diretoria esportiva.
            </p>
            <div className="mt-4 p-3 rounded bg-surface border border-line text-xs text-muted">
              <span className="font-semibold text-accent">
                Atendimento a Pais e Atletas:
              </span>
              <p className="mt-1">
                Agende uma aula experimental e conheça a nossa estrutura
                esportiva.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="site-footer-credits pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted gap-4">
          <p>
            © {new Date().getFullYear()} Aceffut. Todos os direitos reservados.
            Toledo – PR.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href="https://epmdevtech.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent font-semibold underline-offset-4 hover:text-accent-hover hover:underline transition-colors whitespace-nowrap"
            >
              EPM DevTech
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
