import type { Faq } from "@/data/services";

const FaqList = ({ faqs, heading = "Common questions" }: { faqs: Faq[]; heading?: string }) => (
  <section className="section-shell section-pad" aria-labelledby="faq-heading">
    <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
      <div>
        <p className="eyebrow mb-2">Straight answers</p>
        <h2 id="faq-heading" className="display-title text-3xl md:text-4xl">{heading}</h2>
      </div>
      <div className="divide-y divide-border border-y border-border">
        {faqs.map((faq, i) => (
          <details key={faq.question} className="group py-5" open={i === 0}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-foreground marker:hidden">
              {faq.question}<span aria-hidden="true" className="text-2xl font-normal text-primary transition group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-2xl pb-2 pr-8 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FaqList;
