import { ShoppingBag } from 'lucide-react';
import { PRODUCT_OFFERS, ProductOffer } from '../config/offers';

interface FinalCtaAndFooterProps {
  onSelectOffer: (offer: ProductOffer) => void;
}

export function FinalCtaAndFooter({ onSelectOffer }: FinalCtaAndFooterProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B4F9C] via-[#0284C7] to-[#7E22CE] py-16 text-white sm:py-20 lg:py-24">
        {/* Subtle geometric rainbow accent SVG */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 opacity-15"
          viewBox="0 0 300 300"
          fill="none"
        >
          <circle cx="150" cy="150" r="135" stroke="#FACC15" strokeWidth="18" />
          <circle cx="150" cy="150" r="105" stroke="#EC4899" strokeWidth="18" />
          <circle cx="150" cy="150" r="75" stroke="#22C55E" strokeWidth="18" />
        </svg>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display mx-auto max-w-3xl text-[clamp(1.9rem,4vw,3rem)] leading-[1.12] font-bold">
            PEQUENAS ATIVIDADES. GRANDES MOMENTOS DE DESCOBERTA!
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-sky-100 sm:text-lg">
            Escolha sua versão favorita e proporcione momentos de diversão e aprendizado para seu
            pequeno!
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {PRODUCT_OFFERS.map((offer) => (
              <button
                key={offer.id}
                type="button"
                onClick={() => onSelectOffer(offer)}
                className="flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-2xl bg-white px-4 py-4 text-[#12326B] shadow-lg transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FEFCE8]"
              >
                <span className="font-display flex items-center gap-1.5 text-sm font-bold sm:text-base">
                  <ShoppingBag className="h-4 w-4 shrink-0" style={{ color: offer.accentHex }} />
                  <span>{offer.shortTitle}</span>
                </span>
                <span
                  className="font-display mt-0.5 text-xl font-bold tabular-nums"
                  style={{ color: offer.accentHex }}
                >
                  {offer.priceFormatted}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-sky-100 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <p className="font-display text-xl font-bold text-[#0B4F9C]">
                Pequenos <span className="text-[#DB2777]">Gênios</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                100 atividades para aprender e brincar · Crianças de 3 a 7 anos
              </p>
            </div>

            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-slate-600"
            >
              <a href="#atividades" className="hover:text-[#0284C7]">
                Atividades
              </a>
              <a href="#beneficios" className="hover:text-[#0284C7]">
                Benefícios
              </a>
              <a href="#depoimentos" className="hover:text-[#0284C7]">
                Depoimentos
              </a>
              <a href="#versoes" className="hover:text-[#0284C7]">
                Versões
              </a>
              <a href="#duvidas" className="hover:text-[#0284C7]">
                Dúvidas
              </a>
            </nav>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-6 text-center text-xs leading-relaxed text-slate-500">
            <p>
              Versão digital entregue online após confirmação do pagamento. Versões físicas
              produzidas sob encomenda (prazo estimado de produção de até 10 dias úteis, além do
              prazo de transporte e frete calculados conforme o endereço de entrega).
            </p>
            <p className="mt-2 font-semibold text-slate-600">
              © 2026 Pequenos Gênios. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
