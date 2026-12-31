import { ProductOffer } from '../config/offers';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type AllowedMetaEvent = 'PageView' | 'ViewContent' | 'InitiateCheckout' | 'Lead';

interface ServerEventPayload {
  event_name: AllowedMetaEvent;
  event_id: string;
  event_source_url: string;
  value?: number;
  content_name?: string;
  content_ids?: string[];
}

function createEventId(prefix: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}-${randomPart}`;
}

function sendServerCapiEvent(payload: ServerEventPayload): void {
  try {
    void fetch('/api/meta-capi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Silently ignore network interruptions for non-blocking analytics
    });
  } catch {
    // Ignore errors so checkout UX is never blocked
  }
}

export function trackInitiateCheckout(offer: ProductOffer): void {
  const eventId = createEventId(`ic-${offer.id}`);
  const value = Number((offer.priceCents / 100).toFixed(2));
  const contentName = offer.name;
  const contentIds = [offer.id];

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(
      'track',
      'InitiateCheckout',
      {
        content_name: contentName,
        content_ids: contentIds,
        content_type: 'product',
        value,
        currency: 'BRL',
      },
      { eventID: eventId }
    );
  }

  sendServerCapiEvent({
    event_name: 'InitiateCheckout',
    event_id: eventId,
    event_source_url: typeof window !== 'undefined' ? window.location.href : '',
    value,
    content_name: contentName,
    content_ids: contentIds,
  });
}

export function trackViewContent(label: string, contentId: string): void {
  const eventId = createEventId(`vc-${contentId}`);

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(
      'track',
      'ViewContent',
      {
        content_name: label,
        content_ids: [contentId],
        content_type: 'product',
      },
      { eventID: eventId }
    );
  }

  sendServerCapiEvent({
    event_name: 'ViewContent',
    event_id: eventId,
    event_source_url: typeof window !== 'undefined' ? window.location.href : '',
    content_name: label,
    content_ids: [contentId],
  });
}
