import { ArrowRight, Check, ClipboardList, CreditCard, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import MarketingProof from '../components/MarketingProof';
import SEO from '../components/SEO';
import { hireMailto, whatsappLink } from '../lib/contact';
import { auditTitle } from '../lib/serviceOffers';
import { paymentHost, portfolioCheckout } from '../lib/portfolioCheckout';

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
const button = 'inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold !text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700';
const outline = 'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700';

export default function ServicesPage() {
  const [paymentConfig, setPaymentConfig] = useState<unknown>(null);
  useEffect(() => {
    const abort = new AbortController();
    const timeout = window.setTimeout(() => abort.abort(), 3500);
    fetch(paymentHost + '/api/nextgenwebs/config', { cache: 'no-store', signal: abort.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (!abort.signal.aborted) setPaymentConfig(data); })
      .catch(() => {}).finally(() => window.clearTimeout(timeout));
    return () => { window.clearTimeout(timeout); abort.abort(); };
  }, []);
  const checkout = portfolioCheckout(paymentConfig, 'website-marketing-audit');
  const kickoffCheckout = portfolioCheckout(paymentConfig, 'custom-project-kickoff');
  const auditRequest = "Hi Iederees, I'd like to request a Website & Marketing Audit. Please share the next available start date, turnaround and payment steps.";
  const custom = "Hi Iederees, I'd like a quote from NextGenWebs.\nWhat I need:\nIdeal deadline:\nWebsite or business name:";
  const kickoffRequest = "Hi Iederees, I'd like to request the R750 paid Project Kickoff. Please confirm your availability and payment steps.";
  const customSubject = 'NextGenWebs custom project quote';
  const steps = checkout
    ? ['Pay using the secure payment page.', 'After payment clears, send the short brief on the checkout page.', 'I confirm receipt and send you a delivery date.', 'I send your written audit and priority list.']
    : ['Request the next available slot.', 'If you’re happy to proceed, I confirm how to pay.', 'Send a short brief after paying. I confirm receipt and your delivery date.', 'I send your written audit and priority list.'];

  return (
    <>
      <SEO title="Services & Pricing" description="Book a website and marketing audit, or request a quote for a website, content strategy or automation project." path="services/" />
      <div className="relative bg-[#faf7f0] text-slate-950 [color-scheme:light]">
      <article aria-label="NextGenWebs services" className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-6 sm:pt-36">
        <header className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">NextGenWebs · Cape Town &amp; remote</p>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">Services &amp; Pricing</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">Start with a defined audit to know what to fix first, or get a tailored quote if you need someone to build or run it.</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section id="audit" className="scroll-mt-28 rounded-3xl border border-blue-200 bg-white shadow-sm p-6 sm:p-8">
            <ClipboardList className="mb-4 text-blue-700" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">One-time service</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">{auditTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">Find out where people get stuck between discovering your business and sending an enquiry.</p>
                        <p className="mt-4 inline-block rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold text-slate-950">R950 once-off</p>
            {!checkout && <p className="mt-2 text-sm text-slate-700">Online payment is not available yet. Request the audit and I’ll confirm availability and payment steps.</p>}
            <ul className="my-5 space-y-3 text-sm leading-relaxed text-slate-700">
              {auditOutputs.map((output) => (
                <li key={output} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-blue-700" aria-hidden />{output}</li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 min-[520px]:flex min-[520px]:flex-wrap">
              {checkout ? (
                <>
                  <a href={checkout} className={button}><CreditCard size={16} aria-hidden /> Pay for audit</a>
                  
                </>
              ) : (
                <>
                  <a href={whatsappLink(auditRequest)} className={button}><MessageCircle size={16} aria-hidden /> Request an audit</a>
                  <a href={hireMailto(auditTitle, auditRequest)} className={outline}>Request by email</a>
                </>
              )}
            </div>
            {checkout && <p className="mt-3 text-sm text-slate-700">Payment is hosted by NOWPayments. Keep your receipt and return to finish your brief.</p>}
            <section aria-labelledby="audit-process" className="mt-6 border-t border-slate-200 pt-5">
              <h2 id="audit-process" className="mb-4 text-2xl font-bold text-slate-950">How the audit works</h2>
              <ol className="grid gap-3 min-[520px]:grid-cols-2">
                {steps.map((step, index) => (
                  <li key={step} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                    <span className="mb-2 block font-bold text-blue-700">0{index + 1}</span>{step}
                  </li>
                ))}
              </ol>
            </section>
          </section>

          <section id="custom" className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <MessageCircle className="mb-4 text-blue-700" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Custom projects</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">Get a tailored quote</h2>
            <dl className="my-5 space-y-4 text-sm leading-relaxed">
              {customServices.map(([name, description]) => (
                <div key={name}><dt className="font-semibold text-slate-950">{name}</dt><dd className="mt-1 text-slate-700">{description}</dd></div>
              ))}
            </dl>
            <dl className="my-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
              <div className="flex flex-wrap justify-between gap-x-3"><dt>One-page website</dt><dd className="font-bold">From R3,500</dd></div>
              <div className="flex flex-wrap justify-between gap-x-3"><dt>Small business website (up to 5 pages)</dt><dd className="font-bold">From R5,500</dd></div>
            </dl>
            <p className="mb-3 text-sm leading-relaxed text-slate-700">Custom features, automation and ongoing marketing are quoted separately. Domain, hosting and support are confirmed separately.</p>
            <p className="text-sm leading-relaxed text-slate-700">We agree what’s included, the price and the timeline first. Once you accept the quote, a deposit books the work.</p>
            <div className="mt-4 grid gap-3 min-[520px]:flex min-[520px]:flex-wrap">
              <a href={whatsappLink(custom)} className={button}><MessageCircle size={16} aria-hidden /> Get a quote on WhatsApp</a>
              <a href={hireMailto(customSubject, custom)} className={outline}>Get a quote by email</a>
            </div>
            <section aria-labelledby="project-kickoff" className="mt-6 border-t border-slate-200 pt-5">
              <h3 id="project-kickoff" className="text-lg font-bold">Paid Project Kickoff <span className="text-blue-700">· R750</span></h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">Send a short brief after paying. I’ll review it, scope the work with you and send a written quote. If you go ahead, the R750 is credited towards the build.</p>
              {kickoffCheckout
                ? <a href={kickoffCheckout} className={button + ' mt-4'}><CreditCard size={16} aria-hidden /> Pay for project kickoff</a>
                : <><p className="mt-2 text-sm text-slate-700">Online payment is not available yet. Request a kickoff for availability and payment steps.</p>
                  <a href={whatsappLink(kickoffRequest)} className={outline + ' mt-4'}><MessageCircle size={16} aria-hidden /> Request a kickoff</a></>}
            </section>
          </section>
        </div>

        <div className="[&_section]:border-slate-200 [&_section]:bg-white [&_h2]:text-slate-950 [&_p]:text-slate-700 [&_a]:text-blue-700 [&_a:hover]:text-blue-900 [&_a:focus-visible]:outline-blue-700">
          <MarketingProof />
        </div>
        <p className="mt-7"><Link to="/work/butterflies-educare-school-platform/" className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900">See how Butterflies Educare takes applications online <ArrowRight size={16} aria-hidden /></Link></p>
      </article>
      </div>
    </>
  );
}
