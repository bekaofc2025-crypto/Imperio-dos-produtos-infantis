export type OfferId = 'digital' | 'impresso' | 'premium';

export interface ProductOffer {
  id: OfferId;
  shortTitle: string;
  name: string;
  formatLabel: string;
  priceFormatted: string;
  priceCents: number;
  priceNote: string;
  ctaLabel: string;
  accentHex: string;
  accentSoftBg: string;
  buttonBg: string;
  buttonHoverBg: string;
  badgeText?: string;
  isPhysical: boolean;
  includes: string[];
  deliveryDetails: string[];
  shippingNotice?: string;
  checkoutUrl: string;
}

/**
 * Links oficiais do checkout da Cakto.
 * Configure via variáveis de ambiente (VITE_CAKTO_DIGITAL_URL, VITE_CAKTO_IMPRESSO_URL,
 * VITE_CAKTO_PREMIUM_URL) ou substitua as strings vazias abaixo pelos links reais.
 * Enquanto estiverem vazios, nenhum link fictício é usado: o botão abre um resumo
 * transparente do pedido e das condições da versão escolhida.
 */
function sanitizeCheckoutUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

export const CAKTO_CHECKOUT_URLS: Record<OfferId, string> = {
  digital: sanitizeCheckoutUrl(import.meta.env.VITE_CAKTO_DIGITAL_URL),
  impresso: sanitizeCheckoutUrl(import.meta.env.VITE_CAKTO_IMPRESSO_URL),
  premium: sanitizeCheckoutUrl(import.meta.env.VITE_CAKTO_PREMIUM_URL),
};

export const PRODUCT_OFFERS: ProductOffer[] = [
  {
    id: 'digital',
    shortTitle: 'PDF Digital',
    name: 'Pequenos Gênios Digital',
    formatLabel: 'Arquivo PDF para imprimir',
    priceFormatted: 'R$ 17,90',
    priceCents: 1790,
    priceNote: 'Preço especial de lançamento',
    ctaLabel: 'QUERO A VERSÃO DIGITAL',
    accentHex: '#0284C7',
    accentSoftBg: 'bg-sky-50',
    buttonBg: 'bg-[#0284C7]',
    buttonHoverBg: 'hover:bg-[#0369A1]',
    isPhysical: false,
    includes: [
      '100 páginas de atividades.',
      'Arquivo PDF.',
      'Material pronto para imprimir.',
      'Entrega digital após confirmação do pagamento.',
    ],
    deliveryDetails: [
      'Produto 100% digital (não enviado pelos Correios).',
      'Impressão por conta do comprador, em casa ou gráfica.',
      'Instruções de acesso enviadas online após a confirmação do pagamento.',
    ],
    checkoutUrl: CAKTO_CHECKOUT_URLS.digital,
  },
  {
    id: 'impresso',
    shortTitle: 'Kit Impresso',
    name: 'Pequenos Gênios Impresso',
    formatLabel: '100 folhas A4 no envelope',
    priceFormatted: 'R$ 69,90',
    priceCents: 6990,
    priceNote: 'Preço especial de lançamento',
    ctaLabel: 'QUERO RECEBER IMPRESSO',
    accentHex: '#16A34A',
    accentSoftBg: 'bg-emerald-50',
    buttonBg: 'bg-[#16A34A]',
    buttonHoverBg: 'hover:bg-[#15803D]',
    isPhysical: true,
    includes: [
      '100 páginas impressas em papel A4.',
      'Atividades organizadas.',
      'Acondicionamento em envelope.',
      'Produto físico enviado ao endereço do comprador.',
    ],
    deliveryDetails: [
      'Produção sob encomenda.',
      'Prazo estimado de produção de até 10 dias úteis.',
      'Prazo de transporte informado separadamente.',
      'Frete calculado conforme o endereço.',
    ],
    shippingNotice: 'Frete não incluso no valor do produto.',
    checkoutUrl: CAKTO_CHECKOUT_URLS.impresso,
  },
  {
    id: 'premium',
    shortTitle: 'Apostila Premium',
    name: 'Pequenos Gênios Premium',
    formatLabel: 'Capa plastificada e espiral',
    priceFormatted: 'R$ 129,90',
    priceCents: 12990,
    priceNote: 'Preço especial de lançamento',
    ctaLabel: 'QUERO MINHA APOSTILA PREMIUM',
    accentHex: '#7E22CE',
    accentSoftBg: 'bg-purple-50',
    buttonBg: 'bg-[#7E22CE]',
    buttonHoverBg: 'hover:bg-[#6B21A8]',
    badgeText: 'VERSÃO PREMIUM',
    isPhysical: true,
    includes: [
      '100 páginas de atividades impressas.',
      'Capa plastificada.',
      'Encadernação em espiral.',
      'Formato de apostila.',
      'Produto físico enviado ao endereço do comprador.',
    ],
    deliveryDetails: [
      'Produção sob encomenda.',
      'Prazo estimado de produção de até 10 dias úteis.',
      'Prazo de transporte informado separadamente.',
      'Frete calculado conforme o endereço.',
    ],
    shippingNotice: 'Frete não incluso no valor do produto.',
    checkoutUrl: CAKTO_CHECKOUT_URLS.premium,
  },
];

export interface ComparisonRow {
  label: string;
  digital: string;
  impresso: string;
  premium: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: 'Formato',
    digital: 'Arquivo digital (PDF)',
    impresso: '100 folhas A4 no envelope',
    premium: 'Apostila com capa plastificada e espiral',
  },
  {
    label: 'Quantidade',
    digital: '100 páginas',
    impresso: '100 páginas',
    premium: '100 páginas',
  },
  {
    label: 'Impressão',
    digital: 'Impressão por conta do comprador',
    impresso: 'Impressa em papel A4',
    premium: 'Impressa em papel A4',
  },
  {
    label: 'Acabamento',
    digital: 'Digital pronto para imprimir',
    impresso: 'Folhas organizadas em envelope',
    premium: 'Capa plastificada + espiral',
  },
  {
    label: 'Tipo de produto',
    digital: 'Digital (entrega online)',
    impresso: 'Produto físico',
    premium: 'Produto físico',
  },
  {
    label: 'Produção',
    digital: 'Acesso após pagamento confirmado',
    impresso: 'Sob encomenda (até 10 dias úteis)',
    premium: 'Sob encomenda (até 10 dias úteis)',
  },
  {
    label: 'Frete e transporte',
    digital: 'Não se aplica',
    impresso: 'Calculado por endereço (à parte)',
    premium: 'Calculado por endereço (à parte)',
  },
  {
    label: 'Preço de lançamento',
    digital: 'R$ 17,90',
    impresso: 'R$ 69,90',
    premium: 'R$ 129,90',
  },
];
