import { useEffect } from 'react';
import { AlertCircle, Check, ExternalLink, Package, X } from 'lucide-react';
import { ProductOffer } from '../config/offers';

interface OfferModalProps {
  offer: ProductOffer | null;
  onClose: () => void;
}

export function OfferModal({ offer, onClose }: OfferModalProps) {
  useEffect(() => {
    if (!offer) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [offer, onClose]);

  if (!offer) return null;

  const hasLiveCheckout = Boolean(offer.checkoutUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes da oferta ${offer.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-wide text-slate-500 uppercase">
              Resumo da oferta selecionada
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[#0B4F9C]">{offer.name}</h3>
            <p className="text-sm font-semibold text-slate-600">{offer.formatLabel}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar resumo da oferta"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className={`mt-5 rounded-2xl ${offer.accentSoftBg} p-4`}>
          <p className="text-xs font-bold text-slate-600">{offer.priceNote}</p>
          <p
            className="font-display mt-0.5 text-3xl font-bold tabular-nums"
            style={{ color: offer.accentHex }}
          >
            {offer.priceFormatted}
          </p>
          {offer.shippingNotice && (
            <p className="mt-1 text-xs font-bold text-slate-700">{offer.shippingNotice}</p>
          )}
        </div>

        <div className="mt-5">
          <p className="text-xs font-extrabold tracking-wide text-slate-500 uppercase">
            O que você recebe
          </p>
          <ul className="mt-2.5 space-y-2">
            {offer.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: offer.accentHex }} />
                <span className="font-semibold">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
            <Package className="h-4 w-4 shrink-0 text-slate-600" />
            <span>
              {offer.isPhysical ? 'Condições para produto físico' : 'Condições de entrega digital'}
            </span>
          </p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
            {offer.deliveryDetails.map((detail) => (
              <li key={detail}>• {detail}</li>
            ))}
            {offer.isPhysical && (
              <li>
                • Antes de liberar a venda desta versão, é necessário informar endereço de entrega,
                configuração de frete, prazo de produção e atendimento na oferta da Cakto.
              </li>
            )}
          </ul>
        </div>

        {hasLiveCheckout ? (
          <a
            href={offer.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-display mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-base font-bold text-white shadow-md transition-colors ${offer.buttonBg} ${offer.buttonHoverBg}`}
          >
            <span>Ir para o checkout oficial da Cakto</span>
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>
        ) : (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div className="text-xs leading-relaxed text-amber-900">
                <p className="font-bold">Link oficial da Cakto aguardando configuração</p>
                <p className="mt-1">
                  Nenhum link fictício foi inserido nesta página. Para ativar o botão de compra desta
                  oferta, adicione o link oficial da Cakto nas variáveis{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                    VITE_CAKTO_DIGITAL_URL
                  </code>
                  ,{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                    VITE_CAKTO_IMPRESSO_URL
                  </code>{' '}
                  ou{' '}
                  <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                    VITE_CAKTO_PREMIUM_URL
                  </code>
                  .
                </p>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 min-h-11 w-full cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Fechar resumo
        </button>
      </div>
    </div>
  );
}
