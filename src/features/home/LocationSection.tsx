import React, { useState } from 'react';
import { locationInfo } from '@/data/location';
import { MapPin, Navigation, Copy, Check } from 'lucide-react';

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
      className="py-16 md:py-20 bg-background relative border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Address Details */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
              Onde fica a ACEFF
            </h2>
            <p className="mt-4 text-muted text-base leading-relaxed">
              O endereço fica no Jardim Panorama, em Toledo, Paraná.
            </p>

            <div className="mt-8 p-6 rounded-panel bg-surface border border-line space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground text-base sm:text-lg">
                    Endereço Principal
                  </h3>
                  <p className="text-sm text-muted mt-1 font-medium">
                    {locationInfo.address}
                  </p>
                  <p className="text-xs text-muted">
                    {locationInfo.neighborhood}, {locationInfo.city} (
                    {locationInfo.state})
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    CEP {locationInfo.postalCode} • {locationInfo.country}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-line flex flex-wrap items-center gap-3">
                <a
                  href={locationInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-action-icon
                  className="action-primary gap-2 px-5 py-2.5 text-sm"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Traçar Rota no Mapa</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  data-action-icon
                  className="action-secondary gap-2 px-5 py-2.5 text-sm"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-4 h-4 text-success" />
                      <span className="text-success font-bold">
                        Endereço copiado
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-muted" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>
              </div>
              <p
                role="status"
                className={
                  copyStatus === 'error' ? 'text-sm text-muted' : 'sr-only'
                }
              >
                {copyStatus === 'copied' && 'Endereço copiado.'}
                {copyStatus === 'error' &&
                  'Selecione o endereço acima para copiá-lo manualmente.'}
              </p>
            </div>

            <div className="mt-6 p-4 rounded-panel bg-surface border border-line text-xs text-muted">
              Antes de comparecer, confirme o local, a turma e o horário com a
              coordenação.
            </div>
          </div>

          {/* Map Embed or Visual Card */}
          <div className="rounded-panel overflow-hidden border border-line bg-surface h-[420px] relative">
            <iframe
              title="Localização da ACEFF Futsal no Google Maps"
              src={locationInfo.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-control bg-background border border-line text-xs text-muted flex items-center justify-between pointer-events-none">
              <span className="font-semibold text-accent">Toledo, Paraná</span>
              <span className="text-muted">Jardim Panorama</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
