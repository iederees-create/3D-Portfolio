export const auditTitle = 'Website & Marketing Audit';

type AuditCheckout = { priceZar: number; url: string };

// Configure only once the owner confirms the price and an active, reusable
// hosted checkout for this exact service (not a link that expires after one payment).
// These are public display values; never put payment credentials here.
const auditCheckoutConfig: Partial<AuditCheckout> = {};

export function getAuditCheckout(config: Partial<AuditCheckout> = auditCheckoutConfig): AuditCheckout | null {
  const { priceZar, url } = config;
  if (typeof priceZar !== 'number' || !Number.isFinite(priceZar) || priceZar <= 0 || !url) return null;
  try {
    const link = new URL(url);
    if (link.protocol !== 'https:' || link.username || link.password) return null;
    return { priceZar, url: link.href };
  } catch {
    return null;
  }
}
