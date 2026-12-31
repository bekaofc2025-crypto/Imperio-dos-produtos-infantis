import { Check, Info, ShoppingBag } from 'lucide-react';
import { PRODUCT_OFFERS, ProductOffer } from '../config/offers';
import { OfferMockup } from './OfferMockup';

interface PricingSectionProps {
  onSelectOffer: (offer: ProductOffer) => void;
}

export function PricingSection({ onSelectOffer }: PricingSectionProps) {
  return (
    <section id="versoes" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-extrabold tracking-wide text-[#7E22CE]">
            Escolha sua versão
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight font-bold text-[#0B4F9C]">
            Três formas de receber o Pequenos Gênios
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            O mesmo conteúdo completo de 100 atividades nos formatos digital, impresso no envelope
            ou apostila premium com capa plastificada e espiral.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-3">
          {PRODUCT_OFFERS.map((offer) => {
            const isPremium = offer.id === 'premium';
            return (
              <article
                key={offer.id}
                className={`relative flex flex-col rounded-3xl border bg-white p-5 transition-shadow duration-200 hover:shadow-lg sm:p-6 ${
                  isPremium
                    ? 'border-[#7E22CE] shadow-[0_14px_32px_-12px_rgba(126,34,206,0.28)]'
                    : 'border-slate-200 shadow-sm'
                }`}
              >
                {/* Top visual mockup */}
                <div className="relative">
                  {offer.badgeText && (
                    <span className="font-display absolute top-3 right-3 z-30 rounded-md bg-[#7E22CE] px-3 py-1 text-xs font-bold tracking-wide text-white shadow-sm">
                      {offer.badgeText}
                    </span>
                  )}
                  <OfferMockup offerId={offer.id} />
                </div>

                {/* Title & Format */}
                <div className="mt-5">
                  <p className="text-xs font-extrabold tracking-wide text-slate-500">
                    {offer.formatLabel}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[#12326B]">
                    {offer.name}
                  </h3>
                </div>

                {/* Price */}
                <div className={`mt-4 rounded-2xl ${offer.accentSoftBg} p-4`}>
                  <p className="text-xs font-bold text-slate-600">{offer.priceNote}</p>
                  <p
                    className="font-display mt-0.5 text-4xl font-bold tabular-nums"
                    style={{ color: offer.accentHex }}
                  >
                    {offer.priceFormatted}
                  </p>
                  {offer.shippingNotice && (
                    <p className="mt-1 text-xs font-bold text-slate-700">
                      + {offer.shippingNotice.toLowerCase()}
                    </p>
                  )}
                </div>

                {/* Includes */}
                <div className="mt-5 flex-1">
                  <p className="text-xs font-extrabold tracking-wide text-slate-500 uppercase">
                    O que está incluso
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {offer.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: offer.accentHex }}
                        />
                        <span className="font-semibold">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Delivery & production details */}
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
                      <Info className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span>{offer.isPhysical ? 'Produção e envio' : 'Entrega digital'}</span>
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                      {offer.deliveryDetails.map((detail) => (
                        <li key={detail}>• {detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={() => onSelectOffer(offer)}
                  className={`font-display mt-6 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-bold tracking-wide text-white shadow-md transition-all duration-150 hover:-translate-y-0.5 sm:text-base ${offer.buttonBg} ${offer.buttonHoverBg}`}
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span>{offer.ctaLabel}</span>
                </button>
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
          Para os produtos físicos (Kit Impresso e Apostila Premium), o prazo de produção de até 10
          dias úteis é separado do prazo de transporte, e o frete é calculado conforme o endereço de
          entrega antes da finalização do pedido.
        </p>
      </div>
    </section>
  );
}
