export const paymentHost = 'https://product-listing-server.onrender.com';
export const approvedZar = { 'website-marketing-audit': 950, 'custom-project-kickoff': 750 } as const;
export type OfferSku = keyof typeof approvedZar;
type Status = Partial<{ mode: string; offers: unknown[] }>;

export function portfolioCheckout(config: unknown, sku: OfferSku) {
  if (!config || typeof config !== 'object') return null;
  const data = config as Status;
  if (data.mode !== 'live' || !Array.isArray(data.offers)) return null;
  const available = data.offers.some(value => {
    if (!value || typeof value !== 'object') return false;
    const offer = value as Partial<{sku:string; currency:string; amount:number; turnaround:string}>;
    return offer.sku === sku && offer.currency === 'ZAR' && offer.amount === approvedZar[sku]
      && typeof offer.turnaround === 'string' && offer.turnaround.trim().length > 0;
  });
  if (!available) return null;
  const url = new URL('/nextgenwebs-checkout/', paymentHost);
  url.searchParams.set('offer', sku);
  return url.href;
}
