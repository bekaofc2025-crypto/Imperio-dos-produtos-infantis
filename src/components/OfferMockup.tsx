import { OfferId } from '../config/offers';
import { BRAND_COVERS } from '../data/catalog';

interface OfferMockupProps {
  offerId: OfferId;
}

export function OfferMockup({ offerId }: OfferMockupProps) {
  if (offerId === 'digital') {
    return (
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100/80 p-4">
        {/* Stylized tablet/document frame holding real cover */}
        <div className="relative flex items-end justify-center gap-2">
          <div className="w-28 overflow-hidden rounded-xl border-4 border-slate-800 bg-white shadow-lg sm:w-32">
            <img
              src={BRAND_COVERS.vertical}
              alt="Prévia da versão PDF Digital Pequenos Gênios"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <div className="mb-1 flex h-16 w-14 flex-col items-center justify-center rounded-lg border border-sky-200 bg-white shadow-md">
            <span className="font-display text-sm font-bold text-[#0284C7]">PDF</span>
            <span className="text-[11px] font-bold text-slate-500">100 pág.</span>
          </div>
        </div>
      </div>
    );
  }

  if (offerId === 'impresso') {
    return (
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50/70 p-4">
        <div className="relative flex items-end justify-center">
          {/* Printed A4 stack peeking out of envelope */}
          <div className="relative z-10 -mb-6 w-28 -rotate-3 overflow-hidden rounded-md border border-slate-200 bg-white p-1 shadow-md sm:w-32">
            <img
              src={BRAND_COVERS.vertical}
              alt="Prévia do Kit Impresso Pequenos Gênios no envelope"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full rounded-sm object-cover"
            />
          </div>
          {/* Kraft envelope base */}
          <div
            aria-hidden="true"
            className="relative z-20 -ml-16 flex h-24 w-36 flex-col items-center justify-end rounded-lg border-2 border-amber-300 bg-gradient-to-b from-amber-100 to-amber-200 pb-3 shadow-md"
          >
            <span className="rounded bg-white/85 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
              100 folhas A4
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Premium spiral + laminated cover mockup
  const spiralCount = 11;
  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50/80 p-4">
      <div className="relative flex items-center">
        {/* Stacked pages edge illusion */}
        <div
          aria-hidden="true"
          className="absolute -right-2 top-1.5 bottom-1.5 w-3 rounded-r-md border border-slate-300 bg-gradient-to-r from-slate-100 to-white shadow-sm"
        />

        {/* Spiral rings along left binding edge */}
        <div
          aria-hidden="true"
          className="absolute -left-2.5 z-30 flex flex-col justify-between py-2.5"
          style={{ height: '92%' }}
        >
          {Array.from({ length: spiralCount }).map((_, idx) => (
            <span key={idx} className="spiral-ring block h-2 w-4 rounded-full" />
          ))}
        </div>

        {/* Laminated glossy cover */}
        <div className="relative z-20 w-32 overflow-hidden rounded-r-xl rounded-l-sm border-2 border-purple-200 bg-white shadow-[0_14px_28px_-8px_rgba(126,34,206,0.35)] sm:w-36">
          <img
            src={BRAND_COVERS.vertical}
            alt="Prévia da Apostila Premium Pequenos Gênios com capa plastificada e espiral"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="aspect-[3/4] w-full object-cover"
          />
          <div aria-hidden="true" className="laminated-sheen pointer-events-none absolute inset-0" />
        </div>
      </div>
    </div>
  );
}
