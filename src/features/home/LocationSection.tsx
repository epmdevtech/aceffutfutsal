import React, { useState } from 'react';
import { locationInfo } from '@/data/location';
import { MapPin, Navigation, Copy, Check, ExternalLink } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(locationInfo.formattedAddress);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <section
      id="localizacao"
      className="py-24 bg-slate-950 relative border-t border-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Address Details */}
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>Onde Estamos</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight leading-tight">
              Venha Conhecer Nossos Treinamentos
            </h2>
            <p className="mt-4 text-slate-400 text-base leading-relaxed">
              Estamos localizados no Jardim Panorama, em Toledo – Paraná, com
              fácil acesso para famílias de todas as regiões da cidade.
            </p>

            <div className="mt-8 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-slate-100 text-base sm:text-lg">
                    Endereço Principal
                  </h3>
                  <p className="text-sm text-slate-300 mt-1 font-medium">
                    {locationInfo.address}
                  </p>
                  <p className="text-xs text-slate-400">
                    {locationInfo.neighborhood} • {locationInfo.city} –{' '}
                    {locationInfo.state}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    CEP {locationInfo.postalCode} • {locationInfo.country}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
                <a
                  href={locationInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-lg shadow-amber-500/20"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Traçar Rota no Mapa</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs uppercase tracking-wider transition-colors border border-slate-700"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-bold">
                        Endereço Copiado!
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-400" />
                      <span>Copiar Endereço</span>
                    </>
                  )}
                </button>
              </div>
              <p
                role="status"
                className={
                  copyStatus === 'error' ? 'text-sm text-slate-300' : 'sr-only'
                }
              >
                {copyStatus === 'copied' && 'Endereço copiado.'}
                {copyStatus === 'error' &&
                  'Selecione o endereço acima para copiá-lo manualmente.'}
              </p>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 text-xs text-slate-400">
              <span className="font-bold text-slate-200">Recomendação:</span>{' '}
              Entre em contato antes de comparecer para confirmar a turma e o
              horário correspondente à faixa etária do atleta.
            </div>
          </div>

          {/* Map Embed or Visual Card */}
          <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 h-[420px] relative">
            <iframe
              title="Localização da ACEFF Futsal no Google Maps"
              src={locationInfo.googleMapsEmbedUrl}
              className="w-full h-full border-0 filter grayscale contrast-125 opacity-90 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800 text-xs text-slate-300 flex items-center justify-between pointer-events-none">
              <span className="font-semibold text-amber-400">
                Toledo – Paraná
              </span>
              <span className="text-slate-400">Jardim Panorama</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
