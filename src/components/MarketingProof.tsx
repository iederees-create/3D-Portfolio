import { ArrowUpRight } from 'lucide-react';

export default function MarketingProof() {
  return (
    <section aria-labelledby="marketing-in-practice" className="rounded-3xl border border-primary-400/20 bg-primary-500/5 p-6 sm:p-9">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-300">How I market NextGenWebs</p>
      <h2 id="marketing-in-practice" className="text-2xl font-bold text-white sm:text-3xl">Fresh content, not a queue of generic posts.</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
        For my own business, I use a daily workflow to find timely topics and turn them into content small businesses can use. One example: a LinkedIn checklist on making an online store easier for AI shopping tools to understand.
      </p>
      <div className="flex flex-wrap gap-x-6">
      <a href="https://www.linkedin.com/feed/update/urn:li:share:7538851015597543424" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-300 hover:text-white">
        See the LinkedIn checklist <ArrowUpRight size={16} aria-hidden />
      </a>
      <a href="https://www.instagram.com/p/DhCkLxDDfR_/" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-300 hover:text-white">
        See the Instagram enquiry workflow <ArrowUpRight size={16} aria-hidden />
      </a>
      </div>
    </section>
  );
}
