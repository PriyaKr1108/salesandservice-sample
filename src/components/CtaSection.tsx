import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";

const CtaSection = ({ title = "Tell us what your vehicle is doing", text = "Request an appointment online or call the shop directly. We'll start with the symptom and the right inspection." }: { title?: string; text?: string }) => (
  <section className="section-shell pb-14 md:pb-20">
    <div className="relative overflow-hidden rounded-xl bg-earth-dark px-6 py-10 md:px-12 md:py-12">
      <div className="absolute inset-0 fine-grid" />
      <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground/60">Service on Van Dyke</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <Link to="/book" className="button-light">Request appointment <ArrowRight className="h-4 w-4" /></Link>
          <a href={BUSINESS.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"><Phone className="h-4 w-4" />{BUSINESS.phoneDisplay}</a>
        </div>
      </div>
    </div>
  </section>
);

export default CtaSection;
