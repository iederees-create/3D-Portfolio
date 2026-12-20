import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import SEO from '../../components/SEO';

const COVER = `${import.meta.env.BASE_URL}projects/ai-trading-assistant/cover.svg`;
const RELATED_URL = 'https://iederees-create.github.io/deriv-affiliate-launchpad-template/';

const builtItems = [
  'Live data integration: pulls public prices and OHLC candles for volatility indices through a Deriv connector.',
  'Strategy as code: a 15-minute, 20-period moving-average trend filter combined with a 1-minute RSI(14) turning back from 30 or 70.',
  'Scheduled automation: runs every hour and places demo trades automatically when the rules line up.',
  'Risk-control logic: stake limited to $0.35 to $1, sizing at 3.5% of the demo balance, a maximum of 3 trades a day, and an automatic stop after 2 losses in a row or a $1.05 daily loss.',
  'Data logging: every trade is written to CSV with its outcome and P&L so results can be reviewed.',
  'Human in the loop: any real-money trade needs a person to approve it first.',
];

export default function AiTradingAssistantCaseStudyPage() {
  const title = 'AI Trading Assistant (Automation and API Integration)';
  const tagline = 'A rule-based, human-supervised automation that turns a written strategy into testable code.';

  return (
    <>
      <SEO
        title={title}
        description={tagline}
        path="work/ai-trading-assistant/"
        ogImage={COVER}
        ogImageAlt="Abstract chart and code illustration for the AI Trading Assistant project, not a results screenshot"
      />
      <article className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
          <Link to="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/work/" className="hover:text-white">Work</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-300">AI Trading Assistant</span>
        </nav>

        <header className="mb-10">
          <img
            src={COVER}
            alt="Abstract chart and code illustration for the AI Trading Assistant project, not a results screenshot"
            className="mb-8 w-full rounded-2xl border border-white/10 bg-black/20 object-cover"
          />
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">{tagline}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">Role</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-200">Solo developer, built with an AI assistant, December 2026</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">Stack</dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate-200">Deriv public market data API, scheduled automation, technical indicators, CSV logging</dd>
            </div>
          </dl>
        </header>

        <section className="border-t border-white/10 py-10">
          <h2 className="mb-4 text-2xl font-bold text-white">The challenge</h2>
          <p className="text-base leading-relaxed text-slate-300">
            Trading ideas usually live as loose notes, which makes them hard to test or repeat. The goal was to turn one strategy into fixed, checkable rules and run it reliably on a schedule, without ever letting software spend real money on its own.
          </p>
        </section>

        <section className="border-t border-white/10 py-10">
          <h2 className="mb-5 text-2xl font-bold text-white">What I built</h2>
          <ol className="space-y-3">
            {builtItems.map((item, index) => (
              <li key={item} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-400/15 text-sm font-bold text-primary-300">
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-white/10 py-10">
          <h2 className="mb-4 text-2xl font-bold text-white">Skills shown</h2>
          <p className="text-base leading-relaxed text-slate-300">
            API and connector integration, technical indicator calculation, workflow automation and scheduling, risk-control logic, data logging, and human-in-the-loop AI design.
          </p>
        </section>

        <section className="border-t border-white/10 py-10">
          <h2 className="mb-4 text-2xl font-bold text-white">Status</h2>
          <p className="text-base leading-relaxed text-slate-300">
            Demo-only testing is in progress. No performance results are published.
          </p>
        </section>

        <p className="border-t border-white/10 py-10">
          <a
            href={RELATED_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-base font-semibold text-primary-300 hover:text-primary-200"
          >
            Related project: Apex Trade Network launchpad
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </p>

        <section className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-5 sm:p-6">
          <h2 className="mb-3 text-xl font-bold text-amber-100">Disclaimer</h2>
          <p className="text-sm leading-relaxed text-amber-50 sm:text-base">
            This is an independent engineering project and is not affiliated with or endorsed by Deriv. Trading involves risk of loss; this is not financial advice.
          </p>
        </section>
      </article>
    </>
  );
}
