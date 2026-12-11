import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Star, Pause, Play, MapPin, Clock, ShieldCheck, Truck, Wrench } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import ServiceCard from "@/components/ServiceCard";
import BlogCard from "@/components/BlogCard";
import CtaSection from "@/components/CtaSection";
import AppointmentForm from "@/components/AppointmentForm";
import { Button } from "@/components/ui/button";
import { getImage, logoAsset } from "@/assets/assets";
import { homeHeroSlides } from "@/data/home";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { BUSINESS } from "@/data/business";

const Index = () => {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = homeHeroSlides[slide];
  const heroImage = getImage(current.imageKey);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setSlide((value) => (value + 1) % homeHeroSlides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <Layout>
      <Seo title="Tire Shop Detroit | Sales & Service Tire & Suspension" description="Detroit tire shop and auto repair on Van Dyke. New and used tires, alignments, brakes, suspension, truck service, and semi-truck tire road service." path="/" image={heroImage.url} schema={[{ "@type": "WebPage", name: "Detroit tire shop and auto repair", url: "/" }]} />

      <section className="relative h-[46vh] min-h-[380px] max-h-[520px] overflow-hidden bg-earth-dark" aria-roledescription="carousel" aria-label="Featured shop services">
        {homeHeroSlides.map((item, index) => { const image = getImage(item.imageKey); return <img key={item.imageKey} src={image.url} alt={index === slide ? image.alt : ""} width="1280" height="720" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === slide ? "opacity-100" : "opacity-0"}`} />; })}
        <div className="absolute inset-0 hero-vignette" /><div className="absolute inset-0 fine-grid opacity-40" />
        <div className="section-shell relative flex h-full flex-col justify-center pb-14 pt-6">
          <motion.div key={slide} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-2xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary-foreground/65">{current.eyebrow}</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[0.98] tracking-tight text-primary-foreground">{current.title}</h1>
            <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-primary-foreground/80">{current.text}</p>
            <div className="mt-6 flex flex-wrap gap-3"><Button asChild size="lg" className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90"><a href="#appointment">Request appointment <ArrowRight className="h-4 w-4" /></a></Button><Button asChild variant="outline" size="lg" className="border-primary-foreground/45 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><a href={BUSINESS.phoneHref}><Phone className="h-4 w-4" />Call {BUSINESS.phoneDisplay}</a></Button></div>
          </motion.div>
        </div>
        <div className="section-shell absolute inset-x-0 bottom-4 flex items-center justify-between">
          <div className="flex gap-2" aria-label="Choose hero slide">{homeHeroSlides.map((item, index) => <button key={item.imageKey} type="button" onClick={() => setSlide(index)} aria-label={`Show slide ${index + 1}: ${item.eyebrow}`} aria-current={index === slide} className={`flex h-11 w-11 items-center justify-center after:h-1.5 after:rounded-full after:transition-all ${index === slide ? "after:w-8 after:bg-primary-foreground" : "after:w-4 after:bg-primary-foreground/40"}`} />)}</div>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">{paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}</button>
        </div>
      </section>

      <section className="border-b border-border bg-card" aria-label="Shop facts">
        <div className="section-shell grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <a href={BUSINESS.mapUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 py-5 sm:pr-5"><Star className="h-6 w-6 text-primary" /><span><strong className="block text-sm">4.6 on Google</strong><span className="text-xs text-muted-foreground">120 reviews · checked Dec 2026</span></span></a>
          <div className="flex items-center gap-4 py-5 sm:px-5"><ShieldCheck className="h-6 w-6 text-primary" /><span><strong className="block text-sm">50+ years in Detroit</strong><span className="text-xs text-muted-foreground">Locally and family operated</span></span></div>
          <div className="flex items-center gap-4 py-5 sm:pl-5"><Truck className="h-6 w-6 text-primary" /><span><strong className="block text-sm">24-hour semi tire service</strong><span className="text-xs text-muted-foreground">Road calls confirmed by phone</span></span></div>
        </div>
      </section>

      <section id="appointment" className="scroll-mt-28 border-b border-border bg-earth-cream" aria-labelledby="appointment-title">
        <div className="section-shell section-pad">
          <div className="mb-8"><h2 id="appointment-title" className="display-title text-3xl md:text-4xl">Request an appointment</h2><p className="mt-3 text-sm text-muted-foreground">Tell us what your vehicle needs, or call {BUSINESS.phoneDisplay}.</p></div>
          <AppointmentForm />
        </div>
      </section>

      <section className="section-shell section-pad">
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="eyebrow mb-2">Repair starts with the right inspection</p><h2 className="display-title text-3xl md:text-5xl">What does your vehicle need?</h2></div><Link to="/services" className="button-secondary self-start md:self-auto">All services <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map((service, index) => <motion.div key={service.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 3) * 0.08 }}><ServiceCard service={service} /></motion.div>)}</div>
      </section>

      <section className="bg-earth-cream">
        <div className="section-shell section-pad grid items-center gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-lg"><img src={getImage("about").url} alt={getImage("about").alt} width="1280" height="720" loading="lazy" className="aspect-[4/3] w-full object-cover" /></div>
          <div><p className="eyebrow mb-2">On Van Dyke since the early years</p><h2 className="display-title text-3xl md:text-5xl">Big enough for the work. Small enough to listen.</h2><p className="mt-5 text-sm md:text-base leading-relaxed text-muted-foreground">Sales & Service is a second-generation, family-operated truck and auto repair shop. For more than 50 years, the focus has stayed simple: understand the vehicle, explain the work, and help drivers get back on the road.</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/about" className="button-primary">Our story <ArrowRight className="h-4 w-4" /></Link><a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="button-secondary"><MapPin className="h-4 w-4" />Directions</a></div></div>
        </div>
      </section>

      <section className="section-shell section-pad">
        <div className="mb-9"><p className="eyebrow mb-2">Beyond the repair bay</p><h2 className="display-title text-3xl md:text-4xl">Support for work and the road ahead</h2></div>
        <div className="grid gap-6 md:grid-cols-3">
          {[{ key: "fleet", to: "/fleet", title: "Fleet service", text: "Auto and truck repair with a clear inspection and authorization process." },{ key: "roadside", to: "/roadside-assistance", title: "Semi road service", text: "24-hour road service for semi-truck tire repairs. Call for coverage." },{ key: "maintenance", to: "/membership", title: "Maintenance membership", text: "Ask about current enrollment, benefits, and terms for routine care." }].map((item) => <Link key={item.to} to={item.to} className="group overflow-hidden rounded-lg border border-border bg-card"><img src={getImage(item.key).url} alt={getImage(item.key).alt} width="1280" height="720" loading="lazy" className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105" /><div className="p-5"><h3 className="font-display text-2xl font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Learn more <ArrowRight className="h-4 w-4" /></span></div></Link>)}
        </div>
      </section>

      <section className="bg-muted">
        <div className="section-shell section-pad">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="eyebrow mb-2">The Blog</p><h2 className="display-title text-3xl md:text-4xl">Useful answers before the warning light wins</h2><p className="mt-3 max-w-xl text-sm text-muted-foreground">Clear guidance for the tire, brake, alignment, and suspension problems Detroit drivers face.</p></div><Link to="/blog" className="button-secondary self-start">Read the Blog <ArrowRight className="h-4 w-4" /></Link></div>
          <div className="grid gap-6 md:grid-cols-3">{blogPosts.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}</div>
        </div>
      </section>

      <section className="section-shell py-10"><div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-border bg-card p-6 md:flex-row md:items-center"><div className="flex items-start gap-4"><img src={logoAsset.url} alt="" className="h-16 w-16 object-contain" /><div><p className="eyebrow">Weekday shop hours</p><h2 className="mt-1 font-display text-2xl font-semibold">Monday–Friday, 9 AM–5 PM</h2><p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground"><Clock className="h-4 w-4" />Closed Saturday and Sunday</p></div></div><a href={BUSINESS.phoneHref} className="button-primary"><Phone className="h-4 w-4" />{BUSINESS.phoneDisplay}</a></div></section>
      <CtaSection />
    </Layout>
  );
};

export default Index;
