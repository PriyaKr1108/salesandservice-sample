import { Link } from "react-router-dom";
import { Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { services } from "@/data/services";
import { logoAsset } from "@/assets/assets";

const Footer = () => (
  <footer className="bg-earth-dark text-primary-foreground">
    <div className="section-shell py-14 md:py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_0.8fr_1.2fr]">
        <div>
          <Link to="/" className="inline-block rounded-lg bg-card p-2"><img src={logoAsset.url} alt={BUSINESS.name} width="112" height="112" className="h-28 w-28 object-contain" loading="lazy" /></Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/65">Family-operated auto, truck, and tire care on Van Dyke for more than 50 years.</p>
          <a href={BUSINESS.facebookUrl} target="_blank" rel="noreferrer" aria-label="Sales & Service on Facebook" className="mt-5 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground/70 transition hover:bg-primary hover:text-primary-foreground"><Facebook className="h-5 w-5" /></a>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold">Services</h2>
          <ul className="mt-4 space-y-1">{services.map((service) => <li key={service.slug}><Link to={service.path} className="flex min-h-8 items-center text-sm text-primary-foreground/60 hover:text-primary-foreground">{service.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold">Explore</h2>
          <ul className="mt-4 space-y-1">{[{ to: "/fleet", label: "Fleet service" }, { to: "/roadside-assistance", label: "Roadside assistance" }, { to: "/membership", label: "Membership" }, { to: "/blog", label: "Blog" }, { to: "/about", label: "About us" }, { to: "/reviews", label: "Reviews" }, { to: "/book", label: "Book appointment" }].map((link) => <li key={link.to}><Link to={link.to} className="flex min-h-8 items-center text-sm text-primary-foreground/60 hover:text-primary-foreground">{link.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold">Visit or call</h2>
          <div className="mt-4 space-y-3 text-sm text-primary-foreground/65">
            <a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-primary-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /><span>{BUSINESS.address}</span></a>
            <a href={BUSINESS.phoneHref} className="flex items-center gap-3 hover:text-primary-foreground"><Phone className="h-4 w-4" />{BUSINESS.phoneDisplay}</a>
            <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 break-all hover:text-primary-foreground"><Mail className="h-4 w-4 shrink-0" />{BUSINESS.email}</a>
            <p className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4" /><span>Mon–Fri: 9 AM–5 PM<br />Sat–Sun: Closed</span></p>
          </div>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {BUSINESS.name} All rights reserved.</p>
        <p>24-hour road service for semi-truck tire repairs. Call for availability.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
