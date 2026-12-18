import { ArrowRight, Check, ClipboardList, CreditCard, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import MarketingProof from '../components/MarketingProof';
import SEO from '../components/SEO';
import { hireMailto, whatsappLink } from '../lib/contact';
import { auditTitle, getAuditCheckout } from '../lib/serviceOffers';

const customServices = [
  ['Websites & bookings', 'Build or refresh a website that makes it easy to request a quote, book or apply.'],
  ['Marketing & content', 'Plan what to publish, where to reach your customers, and how to send them to a page that matches the post.'],
  ['Automation & dashboards', 'Cut repetitive follow-ups or turn the numbers you already collect into a useful dashboard.'],
];
const auditOutputs = [
  'Review of one website: mobile experience, search basics and how easy it is to enquire.',
  'Review of one marketing channel for consistency, messaging and where it sends visitors.',
  'A short written report with prioritised improvements. Implementation is not included.',
];
const button = 'inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300';
const outline = 'inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300';

export default function ServicesPage() {
  const checkout = getAuditCheckout();
  const auditRequest = "Hi Iederees, I'd like to request a Website & Marketing Audit. Please share the price, next available start date and turnaround.";
  const brief = "Hi Iederees, I've paid for the Website & Marketing Audit.\nPayment reference:\nWebsite:\nMain marketing channel or profile link:\nWhat I'd most like to improve:";
  const custom = "Hi Iederees, I'd like a quote from NextGenWebs.\nWhat I need:\nIdeal deadline:\nWebsite or business name:";
  const customSubject = 'NextGenWebs custom project quote';
  const price = checkout && new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(checkout.priceZar);
  const steps = checkout
    ? ['Pay using the secure payment page.', 'Send the short brief and your payment reference.', 'I confirm receipt and send you a delivery date.', 'I send your written audit and priority list.']
    : ['Request the price and next available slot.', 'If you’re happy to proceed, I send a payment link.', 'Send a short brief after paying. I confirm receipt and your delivery date.', 'I send your written audit and priority list.'];

  return (
    <>
      <SEO title="Services & Pricing" description="Book a website and marketing audit, or request a quote for a website, content strategy or automation project." path="services/" />
      <article aria-label="NextGenWebs services" className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-6 sm:pt-36">
        <header className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-300">NextGenWebs · Cape Town &amp; remote</p>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">Services &amp; Pricing</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">Start with a defined audit to know what to fix first, or get a tailored quote if you need someone to build or run it.</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section id="audit" className="scroll-mt-28 rounded-3xl border border-primary-400/30 bg-primary-500/10 p-6 sm:p-8">
            <ClipboardList className="mb-4 text-primary-300" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-widest text-primary-300">One-time service</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{auditTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">Find out where people get stuck between discovering your business and sending an enquiry.</p>
            <ul className="my-5 space-y-3 text-sm leading-relaxed text-slate-200">
              {auditOutputs.map((output) => (
                <li key={output} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden />{output}</li>
              ))}
            </ul>
            <p className="font-bold text-white">{price ?? 'Price and turnaround confirmed before payment'}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {checkout ? (
                <>
                  <a href={checkout.url} target="_blank" rel="noreferrer" className={button}><CreditCard size={16} aria-hidden /> Pay for audit</a>
                  <a href={whatsappLink(brief)} className={outline}>Already paid? Send your brief <ArrowRight size={16} aria-hidden /></a>
                </>
              ) : (
                <>
                  <a href={whatsappLink(auditRequest)} className={button}><MessageCircle size={16} aria-hidden /> Request an audit</a>
                  <a href={hireMailto(auditTitle, auditRequest)} className={outline}>Request by email</a>
                </>
              )}
            </div>
            {checkout && <p className="mt-3 text-sm text-slate-300">The payment page opens separately. Keep the receipt; don’t share card details in your brief.</p>}
          </section>

          <section id="custom" className="scroll-mt-28 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <MessageCircle className="mb-4 text-primary-300" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-widest text-primary-300">Custom projects</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Get a tailored quote</h2>
            <dl className="my-5 space-y-4 text-sm leading-relaxed">
              {customServices.map(([name, description]) => (
                <div key={name}><dt className="font-semibold text-white">{name}</dt><dd className="mt-1 text-slate-300">{description}</dd></div>
              ))}
            </dl>
            <p className="text-sm leading-relaxed text-slate-300">We agree what’s included, the price and the timeline first. Once you accept the quote, a deposit books the work.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={whatsappLink(custom)} className={button}><MessageCircle size={16} aria-hidden /> Get a quote on WhatsApp</a>
              <a href={hireMailto(customSubject, custom)} className={outline}>Get a quote by email</a>
            </div>
          </section>
        </div>

        <section aria-labelledby="audit-process" className="my-12">
          <h2 id="audit-process" className="mb-4 text-2xl font-bold text-white">How the audit works</h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-slate-300">
                <span className="mb-2 block font-bold text-primary-300">0{index + 1}</span>{step}
              </li>
            ))}
          </ol>
        </section>

        <MarketingProof />
        <p className="mt-7"><Link to="/work/butterflies-educare-school-platform/" className="inline-flex items-center gap-2 font-semibold text-primary-300 hover:text-white">See how Butterflies Educare takes applications online <ArrowRight size={16} aria-hidden /></Link></p>
      </article>
    </>
  );
}
