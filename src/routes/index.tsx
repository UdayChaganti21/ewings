import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CircleCheck, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CounsellingForm } from "@/components/mbbs/CounsellingForm";
import { FLAG, heroLeft, heroRight, helps, countries, nmcRules, comparison, whyUs, checklist, faqs } from "@/components/mbbs/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MBBS Abroad 2026 | NMC Approved Universities | Wisera" },
      { name: "description", content: "Honest MBBS abroad guidance for Indian students. NMC approved universities in 30+ countries, real budgets, free counselling in Hyderabad." },
      { property: "og:title", content: "MBBS Abroad | Wisera Educational Consultancy" },
      { property: "og:description", content: "NMC approved MBBS abroad admissions with honest, transparent counselling." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = "https://api.whatsapp.com/send?phone=+919888798897&text=Hi,%20I%20am%20interested%20to%20study%20MBBS%20abroad,%20I%20need%20complete%20details.";

function Eyebrow({ children }: { children: string }) {
  return <p className="text-sm font-semibold uppercase tracking-widest text-brand">{children}</p>;
}
function Title({ a, em, light }: { a: string; em: string; light?: boolean }) {
  return <h2 className={`mt-3 font-serif text-3xl md:text-5xl ${light ? "text-white" : "text-navy-deep"}`}>{a} <em className="text-brand">{em}</em></h2>;
}

function Index() {
  const [open, setOpen] = useState(false);
  const cta = () => setOpen(true);

  return (
    <div className="font-sans text-foreground">
      <header className="sticky top-0 z-40 bg-navy-deep">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <a href="#top" className="leading-none text-white">
            <span className="text-3xl font-extrabold tracking-tight">Wis<span className="text-brand">e</span>ra</span>
            <span className="block text-[11px] font-semibold">Educational Consultancy</span>
          </a>
          <nav className="flex items-center gap-6 text-sm text-white">
            <a href="#countries" className="hidden hover:text-brand md:inline">Countries</a>
            <a href="#why" className="hidden hover:text-brand md:inline">Why Us</a>
            <a href="#nmc" className="hidden hover:text-brand md:inline">NMC Norms</a>
            <a href="#faqs" className="hidden hover:text-brand md:inline">FAQs</a>
            <button onClick={cta} className="rounded-md bg-brand px-5 py-2 font-semibold text-brand-foreground">Free Counseling</button>
          </nav>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-navy py-20 text-white md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[1fr_480px_1fr]">
          <ul className="order-2 space-y-8 lg:order-1">
            {heroLeft.map(([h, p]) => (
              <li key={h}><div className="flex gap-2 font-semibold md:text-lg"><CircleCheck className="mt-1 size-5 shrink-0" />{h}</div><p className="ml-7 mt-1 text-white/85">{p}</p></li>
            ))}
          </ul>
          <div className="order-1 text-center lg:order-2" id="counsel">
            <h1 className="text-4xl font-bold md:text-5xl">Your MBBS <span className="text-brand">Dream</span><br />Starts Here</h1>
            <div className="my-4 text-4xl">↓↓↓↓</div>
            <div className="rounded-3xl bg-white p-8 text-foreground shadow-2xl">
              <p className="text-muted-foreground">Get answers to all your queries in 5 minutes.</p>
              <button onClick={cta} className="mt-5 w-full rounded-xl bg-brand py-4 text-lg font-semibold text-brand-foreground hover:opacity-90">Schedule Free Counselling</button>
              <p className="mt-4 text-xs text-muted-foreground">Helping Indian students explore MBBS opportunities across 30+ countries.</p>
            </div>
          </div>
          <ul className="order-3 space-y-8">
            {heroRight.map(([h, p]) => (
              <li key={h}><div className="flex gap-2 font-semibold md:text-lg"><CircleCheck className="mt-1 size-5 shrink-0" />{h}</div><p className="ml-7 mt-1 text-white/85">{p}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Who We Help</Eyebrow>
            <Title a="Confused About MBBS Abroad?" em="You're Not Alone." />
            <p className="mt-4 text-muted-foreground">Every year, thousands of bright students miss MBBS in India by a narrow margin. We give you the facts — no false promises, no inflated costs.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {helps.map(([i, h, p]) => (
              <div key={h} className="rounded-2xl bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="text-4xl">{i}</div>
                <h3 className="mt-4 text-xl font-semibold text-navy-deep">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="countries" className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Top Destinations For MBBS Abroad Admissions</Eyebrow>
            <Title a="30+ Countries." em="Only NMC Approved." />
            <p className="mt-4 text-muted-foreground">We partner exclusively with universities recognised by India's National Medical Commission (NMC) and listed in the World Directory of Medical Schools (WDOMS).</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {countries.map(([slug, n, d]) => (
              <button key={slug} onClick={cta} className="group rounded-2xl border border-border bg-card p-5 text-left transition hover:border-brand hover:shadow-lg">
                <img src={FLAG(slug)} alt={`MBBS Abroad - ${n}`} loading="lazy" width={64} height={44} className="h-11 w-16 rounded object-cover" />
                <p className="mt-3 font-semibold text-navy-deep">MBBS in {n}</p>
                <p className="mt-1 text-xs text-muted-foreground">{d}</p>
                <p className="mt-3 text-sm font-semibold text-brand">Know More →</p>
              </button>
            ))}
            <button onClick={cta} className="rounded-2xl border border-dashed border-brand bg-brand/5 p-5 text-left">
              <div className="text-4xl">🗺</div>
              <p className="mt-3 font-semibold text-navy-deep">15+ More</p>
              <p className="mt-1 text-xs text-muted-foreground">Ukraine, Tajikistan, Azerbaijan, Singapore, Central America and more</p>
              <p className="mt-3 text-sm font-semibold text-brand">Know More →</p>
            </button>
          </div>
        </div>
      </section>

      <section id="nmc" className="bg-navy-deep py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Regulatory Compliance</Eyebrow>
            <Title a="New NMC Rules for" em="Foreign MBBS Graduates" light />
            <p className="mt-4 text-white/75">Under the NMC Gazette notification dated 18 November 2021, all foreign medical graduates must meet all six criteria to practice medicine in India.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {nmcRules.map(([h, p], i) => (
              <div key={h} className="rounded-2xl border border-white/10 bg-white/5 p-7 text-white">
                <div className="font-serif text-4xl text-brand">0{i + 1}</div>
                <h3 className="mt-3 text-lg font-semibold">{h}</h3>
                <p className="mt-2 text-sm text-white/75">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Country Wise MBBS Abroad Comparison</Eyebrow>
            <Title a="Top Countries for" em="MBBS Abroad Compared" />
            <p className="mt-4 text-muted-foreground">Key factors to consider before choosing your MBBS destination as an Indian student in 2026.</p>
          </div>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-navy-deep text-white">
                <tr>{["Country", "Total Budget", "Duration", "English Medium", "NEET Required", "NeXT-Friendly"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r[0]} className="border-t border-border even:bg-secondary">
                    {r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? "font-semibold text-navy-deep" : ""}`}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">*Germany tuition is low/free but living costs are high. All budgets include tuition, hostel, food, travel and misc. Figures are indicative — confirm with our counselors.</p>
        </div>
      </section>

      <section id="why" className="bg-secondary py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>Why Choose Us</Eyebrow>
            <Title a="We Tell You the" em="Truth" />
            <p className="font-serif text-3xl text-navy-deep md:text-5xl">, Not What You Want to Hear</p>
            <div className="mt-10 space-y-6">
              {whyUs.map(([h, p], i) => (
                <div key={h} className="flex gap-5">
                  <div className="font-serif text-3xl text-brand">0{i + 1}</div>
                  <div><h3 className="text-lg font-semibold text-navy-deep">{h}</h3><p className="mt-1 text-sm text-muted-foreground">{p}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="h-fit rounded-3xl bg-navy-deep p-8 text-white">
            <h3 className="text-xl font-semibold">Our University Verification Checklist</h3>
            <ul className="mt-6 space-y-4">
              {checklist.map((c) => <li key={c} className="flex gap-3 text-sm"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs">✓</span>{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="faqs" className="py-20">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center">
            <Eyebrow>FAQs</Eyebrow>
            <Title a="Frequently Asked Questions About" em="MBBS Abroad" />
            <p className="mt-4 text-muted-foreground">Honest answers to the questions every student and parent asks us.</p>
          </div>
          <Accordion type="single" collapsible className="mt-10">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-base font-semibold text-navy-deep">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-serif text-3xl md:text-5xl">Ready to Take Your First Step Toward an MBBS Degree?</h2>
          <p className="mt-4 text-white/80">Free counseling · No commitment · Honest advice · Hyderabad-based experts</p>
          <button onClick={cta} className="mt-8 rounded-xl bg-brand px-8 py-4 text-lg font-semibold text-brand-foreground hover:opacity-90">Schedule Free Counseling →</button>
        </div>
      </section>

      <footer className="bg-navy-deep py-6 text-center text-sm text-white/60">© {new Date().getFullYear()} Wisera Educational Consultancy · Hyderabad</footer>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        <a href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg">💬</a>
        <a href="tel:9888798897" aria-label="Call us" className="flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-lg"><Phone className="size-6" /></a>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl text-navy-deep">Schedule Free Counselling</DialogTitle>
            <DialogDescription>Share a few details and our counselor will call you.</DialogDescription>
          </DialogHeader>
          <CounsellingForm />
        </DialogContent>
      </Dialog>
    </div>
  );
}
