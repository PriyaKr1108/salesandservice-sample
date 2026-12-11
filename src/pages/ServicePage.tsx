import { Link } from "react-router-dom";
import { ArrowRight, Check, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import CtaSection from "@/components/CtaSection";
import { getService, services } from "@/data/services";
import { getImage } from "@/assets/assets";
import { BUSINESS } from "@/data/business";
import NotFound from "./NotFound";

const ServicePage = ({ slug }: { slug: string }) => {
  const service = getService(slug);
  if (!service) return <NotFound />;
  const image = getImage(service.imageKey);
  const index = services.findIndex((item) => item.slug === slug);
  const related = [1, 2, 3].map((offset) => services[(index + offset) % services.length]);

  return (
    <Layout>
      <Seo title={service.title} description={service.description} path={service.path} image={image.url} schema={[
        { "@type": "Service", name: service.name, serviceType: service.name, description: service.description, url: service.path, areaServed: { "@type": "City", name: "Detroit" }, provider: { "@id": "/#shop" } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "/" },{ "@type": "ListItem", position: 2, name: "Services", item: "/services" },{ "@type": "ListItem", position: 3, name: service.name, item: service.path }] },
        { "@type": "FAQPage", mainEntity: service.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      ]} />
      <PageHero eyebrow={service.navName} title={service.heroTitle} text={service.heroText} imageKey={service.imageKey} parent={{ label: "Services", to: "/services" }}><Link to={`/book?service=${service.slug}`} className="button-light">Request this service <ArrowRight className="h-4 w-4" /></Link><a href={BUSINESS.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary-foreground/45 px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"><Phone className="h-4 w-4" />{BUSINESS.phoneDisplay}</a></PageHero>

      <section className="section-shell section-pad"><div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]"><div><p className="eyebrow mb-2">A condition-first approach</p><h2 className="display-title text-3xl md:text-4xl">Start with what the vehicle tells us</h2><p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{service.intro}</p></div><aside className="rounded-lg bg-earth-cream p-6"><h3 className="font-display text-2xl font-semibold">When to ask for an inspection</h3><ul className="mt-4 space-y-3">{service.signs.map((sign) => <li key={sign} className="flex items-start gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{sign}</li>)}</ul></aside></div></section>

      <section className="bg-earth-cream"><div className="section-shell section-pad"><div className="mb-8"><p className="eyebrow mb-2">Service options</p><h2 className="display-title text-3xl md:text-4xl">The work, without the guesswork</h2></div><div className="grid gap-6 md:grid-cols-3">{service.work.map((item) => <article key={item.title} className="rounded-lg border border-border bg-card p-6"><h3 className="font-display text-2xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}</div></div></section>

      <section className="section-shell py-10"><div className="flex flex-col gap-5 rounded-lg border border-border p-6 md:flex-row md:items-center md:justify-between"><div><p className="eyebrow">Visit Sales & Service</p><p className="mt-2 text-sm text-muted-foreground">{BUSINESS.address} · {BUSINESS.weekdayHours}</p></div><a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="button-secondary self-start">Get directions <ArrowRight className="h-4 w-4" /></a></div></section>

      <FaqList faqs={service.faqs} heading={`Questions about ${service.name.toLowerCase()}`} />

      <section className="section-shell pb-14"><p className="eyebrow mb-4">Related services</p><div className="grid gap-4 md:grid-cols-3">{related.map((item) => <Link key={item.slug} to={item.path} className="group rounded-lg border border-border p-5 hover:bg-muted"><h3 className="font-display text-xl font-semibold group-hover:text-primary">{item.name}</h3><span className="mt-2 inline-flex items-center gap-2 text-sm text-primary">View service <ArrowRight className="h-4 w-4" /></span></Link>)}</div></section>
      <CtaSection />
    </Layout>
  );
};

export default ServicePage;
