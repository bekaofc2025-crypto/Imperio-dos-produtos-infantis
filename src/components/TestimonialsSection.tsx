import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data/catalog';

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-testimonial="true"]');
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="depoimentos"
      className="scroll-mt-20 border-b border-sky-100 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold tracking-wide text-[#7E22CE]">
              Depoimentos das famílias
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,3.6vw,2.65rem)] leading-tight font-bold text-[#0B4F9C]">
              Quem brinca e aprende com o Pequenos Gênios
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600 sm:text-lg">
              Veja como as famílias usam as 100 atividades no dia a dia com os pequenos.
            </p>
          </div>

          {/* Mobile / tablet carousel controls */}
          <div className="flex shrink-0 items-center gap-2 self-end lg:hidden">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              disabled={!canPrev}
              aria-label="Depoimento anterior"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-[#0B4F9C] transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              disabled={!canNext}
              aria-label="Próximo depoimento"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-[#0B4F9C] transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal snap track on mobile, clean 2x2 grid on desktop */}
        <div
          ref={trackRef}
          onScroll={syncButtons}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 scroll-smooth lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0"
        >
          {TESTIMONIALS_LIST.map((item) => (
            <article
              key={item.id}
              data-testimonial="true"
              className="flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-sky-100 bg-[#F6FAFF] p-6 shadow-sm sm:w-[68%] lg:w-auto"
            >
              <div>
                <Quote className="h-7 w-7 text-sky-300" aria-hidden="true" />
                <p className="mt-3 text-base leading-relaxed font-semibold text-slate-700">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-sky-100 pt-4">
                <div
                  aria-hidden="true"
                  className={`font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold ${item.avatarBg}`}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-[#12326B]">
                    {item.name}
                  </p>
                  <p className="text-xs font-semibold text-slate-500">
                    <span>{item.role}</span>
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    <span>{item.versionLabel}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
