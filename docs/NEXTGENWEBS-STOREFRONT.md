# NextGenWebs services storefront
- The site presents work as examples. A quote buys newly scoped work, not a client’s website, code, assets or customer data.
- The Website & Marketing Audit uses a request flow until NextGenWebs has an approved ZAR price and an active, reusable hosted card payment page for this exact package.
- To enable direct payments, update the public values in src/lib/serviceOffers.ts only after confirming the merchant, package name, exact ZAR amount, availability/turnaround, and that the link supports more than one customer. Never commit provider credentials.
- Verify the hosted amount and merchant against the page before publishing. Use the provider’s test mode for checkout verification; do not make a live charge just to test the site.
- When a paid brief arrives, match the transaction in the merchant dashboard, then confirm receipt and the client’s delivery date. A WhatsApp message or screenshot alone is not proof of payment. If accepting payments by individual link instead, keep the public audit request mode enabled and issue the payment link after the quote.
