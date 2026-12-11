import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import CtaSection from "@/components/CtaSection";
import { BUSINESS } from "@/data/business";
import { getImage } from "@/assets/assets";

const ContactPage = () => (
  <Layout>
    <Seo title="Contact Sales & Service | Detroit Tire Shop" description="Visit Sales & Service at 17711 Van Dyke Ave, Detroit. Call (313) 365-8560, get directions, or send an appointment request. Open weekdays 9–5." path="/contact" image={getImage("about").url} />
    <PageHero eyebrow="Contact" title="Find Sales & Service on Van Dyke" text="Call, get directions, or request an appointment for tire, truck, and auto repair in Detroit." imageKey="about" />
    <section className="section-shell section-pad"><div className="grid gap-10 lg:grid-cols-2"><div><p className="eyebrow mb-2">Contact details</p><h2 className="display-title text-3xl md:text-4xl">Talk to the shop</h2><div className="mt-6 space-y-5"><a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-4 rounded-lg border border-border p-5 hover:bg-muted"><MapPin className="mt-1 h-5 w-5 text-primary" /><span><strong className="block text-sm">Address</strong><span className="mt-1 block text-sm text-muted-foreground">{BUSINESS.address}</span></span></a><a href={BUSINESS.phoneHref} className="flex items-start gap-4 rounded-lg border border-border p-5 hover:bg-muted"><Phone className="mt-1 h-5 w-5 text-primary" /><span><strong className="block text-sm">Phone</strong><span className="mt-1 block text-sm text-muted-foreground">{BUSINESS.phoneDisplay}</span></span></a><a href={`mailto:${BUSINESS.email}`} className="flex items-start gap-4 rounded-lg border border-border p-5 hover:bg-muted"><Mail className="mt-1 h-5 w-5 text-primary" /><span><strong className="block text-sm">Email</strong><span className="mt-1 block break-all text-sm text-muted-foreground">{BUSINESS.email}</span></span></a><div className="flex items-start gap-4 rounded-lg border border-border p-5"><Clock className="mt-1 h-5 w-5 text-primary" /><span><strong className="block text-sm">Regular hours</strong><span className="mt-1 block text-sm text-muted-foreground">Monday–Friday: 9 AM–5 PM<br />Saturday–Sunday: Closed</span></span></div></div></div><div className="overflow-hidden rounded-lg border border-border bg-muted"><iframe title="Map showing Sales & Service Tire & Suspension at 17711 Van Dyke Ave, Detroit" src="https://www.openstreetmap.org/export/embed.html?bbox=-83.034292%2C42.419633%2C-83.014292%2C42.429633&amp;layer=mapnik&amp;marker=42.424633%2C-83.024292" width="100%" height="100%" className="min-h-[430px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="button-primary m-4">Open directions <ExternalLink className="h-4 w-4" /></a></div></div></section>
    <CtaSection />
  </Layout>
);

export default ContactPage;
