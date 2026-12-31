import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, ZoomIn } from 'lucide-react';
import { ActivityCarouselGroup, ActivityPageSample } from '../data/catalog';

interface ActivityCarouselProps {
  group: ActivityCarouselGroup;
  onOpenSample: (items: ActivityPageSample[], index: number, groupTitle: string) => void;
}

function SlideImage({
  src,
  alt,
  pageNumber,
}: {
  src: string;
  alt: string;
  pageNumber: number;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-sky-50 p-4 text-center text-slate-500">
        <FileText className="mb-2 h-8 w-8 text-sky-400" />
        <span className="text-xs font-bold">Página {pageNumber}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
    />
  );
}

export function ActivityCarousel({ group, onOpenSample }: ActivityCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(group.items.length > 1);

  const syncScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 8);
    setCanNext(scrollLeft < scrollWidth - clientWidth - 8);

    const firstCard = el.querySelector<HTMLElement>('[data-slide="true"]');
    if (firstCard) {
      const step = firstCard.offsetWidth + 16;
      const estimated = Math.round(scrollLeft / step);
      setActiveIndex(Math.max(0, Math.min(group.items.length - 1, estimated)));
    }
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group.items.length]);

  const scrollToSlide = (targetIndex: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-slide="true"]');
    const clamped = Math.max(0, Math.min(cards.length - 1, targetIndex));
    const card = cards[clamped];
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(clamped);
    }
  };

  const handleStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-slide="true"]');
    const step = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div
      id={`carrossel-${group.id}`}
      className={`scroll-mt-24 rounded-3xl border ${group.accentBorder} ${group.accentBg} p-4 sm:p-6 lg:p-7`}
    >
      {/* Carousel Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className={`text-xs font-extrabold tracking-wide uppercase ${group.accentText}`}>
            <span className="tabular-nums">{group.items.length}</span> páginas de amostra
          </p>
          <h3 className={`font-display mt-1 text-2xl font-bold sm:text-[1.7rem] ${group.accentText}`}>
            {group.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-base">
            {group.description}
          </p>
        </div>

        {/* Arrow Controls */}
        <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            disabled={!canPrev}
            aria-label={`Anterior em ${group.title}`}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${group.buttonHover}`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            disabled={!canNext}
            aria-label={`Próxima em ${group.title}`}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${group.buttonHover}`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Snap Carousel Track */}
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:thin]"
      >
        {group.items.map((sample, idx) => (
          <button
            key={`${group.id}-${sample.id}`}
            data-slide="true"
            type="button"
            onClick={() => onOpenSample(group.items, idx, group.title)}
            className="group flex w-[76%] shrink-0 cursor-pointer snap-start flex-col overflow-hidden rounded-2xl border border-white bg-white p-2.5 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md sm:w-[44%] md:w-[32%] lg:w-[27%]"
          >
            <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white">
              <SlideImage
                src={sample.imageSrc}
                alt={sample.alt}
                pageNumber={sample.pageNumber}
              />
              <span
                aria-hidden="true"
                className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B4F9C]/85 text-white opacity-90 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ZoomIn className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-2.5 px-1 pb-1">
              <p className="text-xs font-bold text-slate-500">
                <span className="tabular-nums">Pág. {sample.pageNumber}</span>
                <span aria-hidden="true" className="mx-1.5 text-slate-300">
                  ·
                </span>
                <span>{sample.categoryLabel}</span>
              </p>
              <p className="mt-1 line-clamp-2 text-sm leading-snug font-bold text-slate-800">
                {sample.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Carousel Position Dots */}
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" aria-label={`Posição do carrossel ${group.title}`}>
          {group.items.map((sample, idx) => (
            <button
              key={`dot-${group.id}-${sample.id}`}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Ir para página ${sample.pageNumber}`}
              aria-current={activeIndex === idx ? 'true' : undefined}
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-150 ${
                activeIndex === idx ? `w-7 ${group.accentDot}` : 'w-2.5 bg-slate-300/80 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <span className="text-xs font-semibold text-slate-500">
          Toque na folha para ampliar
        </span>
      </div>
    </div>
  );
}
