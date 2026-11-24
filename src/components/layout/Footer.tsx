import React from 'react';
import { Instagram, MapPin, Phone, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/brand/logo.webp"
                alt="Escudo Oficial ACEFF Futsal"
                className="w-12 h-12 object-contain rounded-full border border-amber-500/30"
              />
              <div>
                <span className="font-black text-xl tracking-wider text-slate-100 uppercase">
                  ACEFF <span className="text-amber-500 font-bold">FUTSAL</span>
                </span>
                <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">
                  Toledo • Paraná
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Mais que futsal, formação para a vida. Desenvolvendo atletas e
              cidadãos da iniciação esportiva ao rendimento em Toledo – PR.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/aceffutfutsal/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-amber-500 hover:text-white hover:bg-red-700 transition-colors"
                aria-label="Perfil Oficial no Instagram @aceffutfutsal"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-200 font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-3">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/#hero"
                  className="hover:text-amber-400 transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="/#sobre"
                  className="hover:text-amber-400 transition-colors"
                >
                  A ACEFF e Fundadores
                </a>
              </li>
              <li>
                <a
                  href="/#formacao"
                  className="hover:text-amber-400 transition-colors"
                >
                  Metodologia e Valores
                </a>
              </li>
              <li>
                <a
                  href="/#categorias"
                  className="hover:text-amber-400 transition-colors"
                >
                  Categorias de Formação
                </a>
              </li>
              <li>
                <a
                  href="/campeonatos"
                  className="hover:text-amber-400 transition-colors"
                >
                  Competições e Títulos
                </a>
              </li>
              <li>
                <a
                  href="/noticias"
                  className="hover:text-amber-400 transition-colors"
                >
                  Notícias e Comunicados
                </a>
              </li>
              <li>
                <a
                  href="/#galeria"
                  className="hover:text-amber-400 transition-colors"
                >
                  Galeria de Fotos
                </a>
              </li>
            </ul>
          </div>

          {/* Institutional Contacts */}
          <div>
            <h3 className="text-slate-200 font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-3">
              Localização e Contato
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  Av. Egydio Gerônymo Munaretto, 4000
                  <br />
                  Jardim Panorama, Toledo – PR
                  <br />
                  CEP 85911-000, Brasil
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href="/#matricula" className="hover:text-amber-400">
                  Canal de atendimento
                </a>
              </li>
            </ul>
          </div>

          {/* Disclaimer & Transparency */}
          <div>
            <h3 className="text-slate-200 font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-3">
              Transparência
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Este site institucional é uma proposta comercial e de presença
              digital desenvolvida para a <strong>ACEFF Futsal</strong>.
              Horários, vagas e dados específicos estão sujeitos a confirmação
              direta com a diretoria esportiva.
            </p>
            <div className="mt-4 p-3 rounded bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="font-semibold text-amber-400">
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} ACEFF Futsal. Todos os direitos
            reservados. Toledo – PR.
          </p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Desenvolvido com excelência por</span>
            <a
              href="https://github.com/epmdevtech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 font-bold hover:underline inline-flex items-center gap-1"
            >
              EPM DevTech
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
