import { Link } from "react-router-dom";
import { ArrowRight, Search, MessageSquare, Wrench } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import FaqList from "@/components/FaqList";
import CtaSection from "@/components/CtaSection";
import { services } from "@/data/services";
import { getImage } from "@/assets/assets";

const faqs = [
  { question: "Which service should I request?", answer: "Choose the closest match, then describe the symptom. If you are unsure, select general auto repair and let the inspection identify the next step." },
  { question: "Do you service trucks as well as cars?", answer: "Yes. The shop publishes car, truck, commercial tire, and semi-truck tire repair services. Call with vehicle details to confirm the appointment." },
  { question: "Where is the shop?", answer: "Sales & Service is at 17711 Van Dyke Ave, Detroit, MI 48234. Regular hours are Monday through Friday, 9 AM to 5 PM." },
  { question: "Can I get a price before inspection?", answer: "Call with the vehicle and service details for current guidance. Final repair scope and pricing depend on the vehicle's condition and inspection findings." },
];

const ServicesPage = () => (
  <Layout>
    <Seo title="Auto & Tire Services Detroit | Sales & Service" description="Explore tire, alignment, brake, suspension, truck, and auto repair services in Detroit. Request an appointment or call Sales & Service on Van Dyke." path="/services" image={getImage("about").url} schema={[{ "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: s.path })) }]} />
    <PageHero eyebrow="Services" title="Auto and Tire Services for Detroit Drivers" text="One shop for tires, alignment, brakes, suspension, and mechanical repair, with commercial truck capability too." imageKey="about"><Link to="/book" className="button-light">Request appointment <ArrowRight className="h-4 w-4" /></Link></PageHero>
    <section className="section-shell section-pad"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div></section>
    <section className="bg-earth-cream"><div className="section-shell section-pad"><div className="mb-8"><p className="eyebrow mb-2">A clearer repair visit</p><h2 className="display-title text-3xl md:text-4xl">From symptom to next step</h2></div><div className="grid gap-6 md:grid-cols-3">{[{ icon: Search, title: "Inspect", text: "Start with the vehicle, your description, and the actual findings." },{ icon: MessageSquare, title: "Explain", text: "Discuss the recommended scope before the work begins." },{ icon: Wrench, title: "Repair", text: "Complete the agreed work and review any related care." }].map((step) => <div key={step.title} className="rounded-lg border border-border bg-card p-6"><step.icon className="h-6 w-6 text-primary" /><h3 className="mt-4 font-display text-2xl font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p></div>)}</div></div></section>
    <FaqList faqs={faqs} />
    <CtaSection />
  </Layout>
);

export default ServicesPage;
