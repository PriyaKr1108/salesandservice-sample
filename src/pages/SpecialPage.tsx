import { Link } from "react-router-dom";
import { ArrowRight, Phone, Star, ExternalLink, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import CtaSection from "@/components/CtaSection";
import { BUSINESS } from "@/data/business";
import { getImage } from "@/assets/assets";

type Kind = "fleet" | "roadside" | "membership" | "about" | "reviews";

export const specialPages = {
  fleet: {
    eyebrow: "Fleet service", title: "Fleet Repair in Detroit That Keeps Work Moving", meta: "Fleet Auto Repair Detroit | Sales & Service", description: "Auto and truck fleet repair in Detroit with inspection-led service and clear authorization. Call Sales & Service about your work vehicles and tire needs.", imageKey: "fleet",
    text: "Auto and truck repair for work vehicles, with service planned around condition, duty cycle, and clear approval.",
    intro: "Work vehicles need more than a generic checklist. We start with the vehicle's use, service history, and current symptoms, then discuss the findings with the person authorized to approve work.",
    cards: [{ title: "Cars & trucks", text: "Published capabilities cover auto repair, truck repair, tires, brakes, steering, suspension, and related maintenance." },{ title: "Commercial tires", text: "Ask about available truck and commercial tire options by size, axle position, and workload." },{ title: "Semi tire road calls", text: "For semi-truck tire failures, 24-hour road service is listed. Call to confirm coverage and availability." }],
    bullets: ["Share the vehicle list and service contacts", "Describe duty cycle, loads, and recurring symptoms", "Set authorization and callback expectations"],
    faqs: [{ question: "Do you service mixed fleets?", answer: "The shop publishes auto and truck repair capabilities. Call with vehicle types and service needs to confirm fit and scheduling." },{ question: "Can drivers call for semi tire road service?", answer: "Yes. Provide the exact location, tire size, axle position, damage, load status, and a reliable callback number." },{ question: "Do you publish fleet pricing?", answer: "No universal fleet prices are published. Scope and pricing depend on the vehicle and inspection findings." }],
  },
  roadside: {
    eyebrow: "Roadside assistance", title: "24-Hour Semi-Truck Tire Road Service in Detroit", meta: "24-Hour Semi Tire Service Detroit | Sales & Service", description: "24-hour road service for semi-truck tire repairs in Detroit. Call Sales & Service with your location, tire size, axle position, and vehicle details.", imageKey: "roadside",
    text: "Emergency road service listed for semi-truck tire repairs. Call any hour to confirm coverage and response availability.",
    intro: "A roadside tire call starts with safety and clear information. Sales & Service lists 24-hour road service for semi-truck tire repairs; the shop confirms location, coverage, and response availability when you call.",
    cards: [{ title: "Share your location", text: "Give the road, direction, nearest exit or cross street, and any access limits. A dropped pin can help." },{ title: "Identify the tire", text: "Provide tire size, steer/drive/trailer position, visible damage, and whether a dual assembly is involved." },{ title: "Stay safely clear", text: "Follow your company's emergency procedure and do not inspect a damaged tire in an exposed traffic area." }],
    bullets: ["Truck and trailer details", "Load status and wheel condition", "Fleet authorization and callback number"],
    faqs: [{ question: "Is roadside assistance available for passenger cars?", answer: "The published 24-hour emergency service specifically covers semi-truck tire repairs. Passenger-vehicle drivers should call to ask what assistance is available." },{ question: "Is every roadside tire repair possible?", answer: "No. Injury location, casing condition, wheel condition, and safe working conditions determine whether repair or replacement is appropriate." },{ question: "How do I request road service?", answer: "Call (313) 365-8560 with your exact location, tire details, truck information, and callback number. Availability is confirmed during the call." }],
  },
  membership: {
    eyebrow: "Maintenance membership", title: "Maintenance Membership for Easier Routine Care", meta: "Auto Maintenance Membership Detroit | Sales & Service", description: "Ask Sales & Service in Detroit about current maintenance membership enrollment, benefits, and terms for routine tire and vehicle care.", imageKey: "maintenance",
    text: "A simpler way to think about repeat care. Ask the shop about current enrollment, benefits, and terms before joining.",
    intro: "Routine care is easier when the vehicle's history and next need are clear. If you are interested in a maintenance membership, contact the shop for current availability, included benefits, exclusions, and cancellation terms.",
    cards: [{ title: "Ask about tire care", text: "Discuss whether rotation, inspection, or other tire services are included in any current plan." },{ title: "Ask about reminders", text: "Tell us how you prefer to track routine maintenance and upcoming vehicle needs." },{ title: "Read the terms", text: "Confirm eligible vehicles, benefit limits, pricing, cancellation, and exclusions directly before enrollment." }],
    bullets: ["No invented discounts or unlimited claims", "Current benefits confirmed by the shop", "Vehicle eligibility discussed before joining"],
    faqs: [{ question: "What does the membership include?", answer: "Benefits are not assumed on this website. Contact the shop for the current plan, inclusions, limits, and terms." },{ question: "Can I ask about membership without enrolling?", answer: "Yes. Use the appointment form's Membership question option or call the shop for current information." },{ question: "Are membership prices published?", answer: "No current membership price has been verified for publication. The shop can provide current pricing and terms directly." }],
  },
  about: {
    eyebrow: "About us", title: "A Detroit Family Shop With More Than 50 Years Behind It", meta: "About Sales & Service | Detroit Family Auto Shop", description: "Meet Sales & Service, a second-generation, family-operated Detroit auto and truck repair shop serving drivers on Van Dyke for more than 50 years.", imageKey: "about",
    text: "Second-generation, locally and family operated, with truck and auto repair rooted on Van Dyke.",
    intro: "Sales & Service Tire & Suspension Inc. has served Detroit and surrounding areas for more than 50 years. The family-operated shop combines tire, suspension, truck, and general auto repair at one Van Dyke location.",
    cards: [{ title: "Local continuity", text: "The business describes more than five decades at the same Detroit location, with second-generation ownership." },{ title: "Cars and commercial work", text: "Published services span passenger auto repair, truck repair, commercial tires, and semi-truck tire road calls." },{ title: "Practical guidance", text: "The aim is to understand the concern, inspect the vehicle, and explain the recommended work clearly." }],
    bullets: ["Family and locally operated", "More than 50 years serving Detroit", "Auto, truck, and tire capabilities"],
    faqs: [{ question: "How long has the shop served Detroit?", answer: "Public business listings describe more than 50 years serving Detroit and surrounding areas, with second-generation family operation." },{ question: "Where is Sales & Service located?", answer: "The shop is at 17711 Van Dyke Ave, Detroit, MI 48234." },{ question: "What does the shop specialize in?", answer: "Tires, suspension, steering, wheel alignment, brakes, general auto repair, and truck repair are among its published capabilities." }],
  },
  reviews: {
    eyebrow: "Reviews", title: "Read What Detroit Drivers Say on Google", meta: "Customer Reviews | Sales & Service Detroit", description: "See the current Google rating and review count for Sales & Service Tire & Suspension in Detroit, with a direct link to the public business profile.", imageKey: "tires",
    text: "Real review information stays on its original platform. We link to Google rather than copying or inventing customer quotes.",
    intro: "The public listing showed 4.6 out of 5 from 120 reviews when checked in December 2026. Ratings and counts can change, so the linked Google profile is the place to read the latest customer feedback.",
    cards: [{ title: "Unedited customer voices", text: "Read full reviews on Google instead of selected or rewritten excerpts on this website." },{ title: "Current public rating", text: "The rating shown here is dated because review totals and averages change over time." },{ title: "Your own experience", text: "Use the Google profile to leave feedback about a real visit to the shop." }],
    bullets: ["4.6 out of 5 when checked", "120 public reviews when checked", "Source: Google Business Profile"],
    faqs: [{ question: "Are customer testimonials reproduced here?", answer: "No. We link to the public Google profile so reviews remain in their original context and are not selectively rewritten." },{ question: "When was the rating checked?", answer: "The displayed rating and review count were checked in December 2026. Google may show newer information." },{ question: "Where can I leave a review?", answer: "Use the Google profile linked on this page to share feedback about your own visit." }],
  },
} as const;

const SpecialPage = ({ kind }: { kind: Kind }) => {
  const page = specialPages[kind];
  const image = getImage(page.imageKey);
  return (
    <Layout>
      <Seo title={page.meta} description={page.description} path={`/${kind === "roadside" ? "roadside-assistance" : kind}`} image={image.url} schema={[{ "@type": "FAQPage", mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }]} />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} imageKey={page.imageKey}>{kind === "roadside" ? <a href={BUSINESS.phoneHref} className="button-light"><Phone className="h-4 w-4" />Call for road service</a> : <Link to={kind === "membership" ? "/book?service=membership" : "/book"} className="button-light">{kind === "reviews" ? "Request service" : kind === "membership" ? "Ask about membership" : "Request appointment"}<ArrowRight className="h-4 w-4" /></Link>}</PageHero>
      {kind === "reviews" && <section className="section-shell pt-14"><a href={BUSINESS.mapUrl} target="_blank" rel="noreferrer" className="flex flex-col items-start justify-between gap-6 rounded-lg bg-earth-dark p-8 text-primary-foreground md:flex-row md:items-center"><div className="flex items-center gap-5"><Star className="h-10 w-10" /><div><span className="font-display text-5xl font-semibold">{BUSINESS.rating}</span><span className="ml-2 text-primary-foreground/60">out of 5</span><p className="mt-1 text-sm text-primary-foreground/65">{BUSINESS.reviewCount} Google reviews · checked {BUSINESS.reviewChecked}</p></div></div><span className="button-light">Read reviews on Google <ExternalLink className="h-4 w-4" /></span></a></section>}
      <section className="section-shell section-pad"><div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]"><div><p className="eyebrow mb-2">{kind === "about" ? "A long Detroit history" : "What to know"}</p><h2 className="display-title text-3xl md:text-4xl">{kind === "reviews" ? "Review information with a source and date" : "Useful service, plainly explained"}</h2><p className="mt-5 text-base leading-relaxed text-muted-foreground">{page.intro}</p></div><aside className="rounded-lg bg-earth-cream p-6"><h3 className="font-display text-2xl font-semibold">At a glance</h3><ul className="mt-4 space-y-3">{page.bullets.map((item) => <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}</ul></aside></div></section>
      <section className="bg-earth-cream"><div className="section-shell section-pad"><div className="grid gap-6 md:grid-cols-3">{page.cards.map((card) => <article key={card.title} className="rounded-lg border border-border bg-card p-6"><h3 className="font-display text-2xl font-semibold">{card.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.text}</p></article>)}</div></div></section>
      <FaqList faqs={[...page.faqs]} />
      <CtaSection title={kind === "roadside" ? "Need semi-truck tire road service?" : "Ready to talk about your vehicle?"} text={kind === "roadside" ? "Call (313) 365-8560 any hour. Coverage and response availability are confirmed during the call." : "Request an appointment online or call the Van Dyke shop during weekday business hours."} />
    </Layout>
  );
};

export default SpecialPage;
