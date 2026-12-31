import { useState } from 'react';
import { ProductOffer } from '../config/offers';
import { trackInitiateCheckout } from '../utils/metaPixel';

interface CheckoutButtonProps {
  offer: ProductOffer;
  className: string;
  children: React.ReactNode;
  noticeClassName?: string;
}

/**
 * Botão direto para o checkout oficial da Cakto (sem modal intermediário).
 * Quando o link da oferta está configurado, renderiza um link <a> direto.
 * Enquanto o link não for informado, exibe um aviso discreto inline ao clicar.
 */
export function CheckoutButton({
  offer,
  className,
  children,
  noticeClassName = 'mt-2 text-center text-xs font-semibold text-amber-800',
}: CheckoutButtonProps) {
  const [showPendingNotice, setShowPendingNotice] = useState(false);

  if (offer.checkoutUrl) {
    return (
      <a
        href={offer.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackInitiateCheckout(offer)}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => {
          trackInitiateCheckout(offer);
          setShowPendingNotice(true);
        }}
        className={className}
      >
        {children}
      </button>
      {showPendingNotice && (
        <p role="status" className={noticeClassName}>
          Link da Cakto ainda não adicionado para {offer.shortTitle}.
        </p>
      )}
    </div>
  );
}
