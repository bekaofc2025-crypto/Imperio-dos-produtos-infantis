import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  ACTIVITY_CAROUSELS,
  ACTIVITY_SAMPLES,
  ActivityPageSample,
} from '../data/catalog';
import { ActivityCarousel } from './ActivityCarousel';
import { trackViewContent } from '../utils/metaPixel';

interface LightboxState {
  title: string;
  items: ActivityPageSample[];
  index: number;
}

export function MaterialShowcase() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setLightbox(null);
      } else if (event.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null
        );
      } else if (event.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  const scrollToCarousel = (id: string) => {
    const el = document.getElementById(`carrossel-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeSample = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <section id="atividades" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-extrabold tracking-wide text-[#DB2777]">
            O que a criança vai encontrar
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight font-bold text-[#0B4F9C]">
            UM MUNDO DE DESCOBERTAS EM UM SÓ MATERIAL!
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Navegue pelos carrosséis separados abaixo e veja amostras reais de cada tipo de
            atividade do Pequenos Gênios.
          </p>
        </div>

        {/* Quick Jump Links to each separated carousel */}
        <div
          aria-label="Ir para categoria"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {ACTIVITY_CAROUSELS.map((group) => (
            <button
              key={`jump-${group.id}`}
              type="button"
              onClick={() => scrollToCarousel(group.id)}
              className={`min-h-10 cursor-pointer whitespace-nowrap rounded-xl border ${group.accentBorder} bg-white px-3.5 py-2 text-xs font-extrabold ${group.accentText} transition-colors sm:text-sm ${group.buttonHover}`}
            >
              {group.title.replace(' e labirintos', '').replace(' e pontilhado', '')}
            </button>
          ))}
        </div>

        {/* Separate Carousels per Activity Category */}
        <div className="mt-10 space-y-8">
          {ACTIVITY_CAROUSELS.map((group) => (
            <ActivityCarousel
              key={group.id}
              group={group}
              onOpenSample={(items, index, title) => {
                const sample = items[index];
                if (sample) {
                  trackViewContent(`${title} — Pág. ${sample.pageNumber}`, sample.id);
                }
                setLightbox({ items, index, title });
              }}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-semibold text-slate-500 sm:text-sm">
          Todas as {ACTIVITY_SAMPLES.length} folhas exibidas são amostras reais retiradas
          diretamente do material completo de 100 páginas.
        </p>
      </div>

      {/* Lightbox Modal scoped to the opened carousel */}
      {lightbox && activeSample && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualizar ${activeSample.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-500">
                  <span>{lightbox.title}</span>
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">
                    ·
                  </span>
                  <span className="tabular-nums">Página {activeSample.pageNumber}</span>
                </p>
                <p className="truncate font-display text-base font-bold text-[#0B4F9C] sm:text-lg">
                  {activeSample.title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Fechar visualização"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50 p-3 sm:p-5">
              <img
                src={activeSample.imageSrc}
                alt={activeSample.alt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[68vh] w-auto rounded-xl border border-slate-200 bg-white shadow-sm"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3 sm:px-5">
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index - 1 + prev.items.length) % prev.items.length,
                        }
                      : null
                  )
                }
                className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-sky-50 hover:text-[#0B4F9C]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Anterior</span>
              </button>

              <span className="tabular-nums text-xs font-bold text-slate-500 sm:text-sm">
                {lightbox.index + 1} / {lightbox.items.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? { ...prev, index: (prev.index + 1) % prev.items.length }
                      : null
                  )
                }
                className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-sky-50 hover:text-[#0B4F9C]"
              >
                <span>Próxima</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
