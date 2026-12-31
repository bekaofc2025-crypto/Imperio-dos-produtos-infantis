import { ShoppingBag } from 'lucide-react';
import { PRODUCT_OFFERS, ProductOffer } from '../config/offers';

interface OfferSummarySectionProps {
  onSelectOffer: (offer: ProductOffer) => void;
}

export function OfferSummarySection({ onSelectOffer }: OfferSummarySectionProps) {
  return (
    <section className="border-y border-sky-100 bg-gradient-to-b from-[#E0F2FE]/60 to-[#F6FAFF] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display inline-block rounded-md bg-[#FACC15] px-3 py-1 text-xs font-bold tracking-wider text-[#12326B] uppercase">
            Preços especiais de lançamento
          </p>
          <h2 className="font-display mt-4 text-[clamp(1.75rem,3.6vw,2.65rem)] leading-tight font-bold text-[#0B4F9C]">
            ESCOLHA COMO VOCÊ QUER RECEBER O PEQUENOS GÊNIOS!
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Selecione a versão desejada abaixo para ir diretamente à oferta correspondente.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PRODUCT_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className={`flex flex-col items-center rounded-3xl border bg-white p-6 text-center shadow-sm ${
                offer.id === 'premium' ? 'border-[#7E22CE]' : 'border-sky-200'
              }`}
            >
              <p className="font-display text-lg font-bold text-[#12326B]">{offer.shortTitle}</p>
              <p className="mt-0.5 text-xs font-semibold text-slate-500">{offer.formatLabel}</p>
              <p
                className="font-display mt-4 text-4xl font-bold tabular-nums"
                style={{ color: offer.accentHex }}
              >
                {offer.priceFormatted}
              </p>
              <p className="mt-1 text-xs font-bold text-slate-500">
                {offer.isPhysical ? 'Frete calculado por endereço' : 'Entrega digital online'}
              </p>

              <button
                type="button"
                onClick={() => onSelectOffer(offer)}
                className={`font-display mt-5 flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold tracking-wide text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 ${offer.buttonBg} ${offer.buttonHoverBg}`}
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span>{offer.ctaLabel}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
