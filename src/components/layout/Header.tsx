import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Menu, X, ChevronDown, MapPin, FileText, Phone, CalendarDays, Clock } from "lucide-react";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { BUSINESS } from "@/data/business";
import { logoAsset } from "@/assets/assets";

const companyLinks = [
  { to: "/fleet", label: "Fleet service" },
  { to: "/roadside-assistance", label: "Roadside assistance" },
  { to: "/membership", label: "Maintenance membership" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setSearchOpen(false); setMobileOpen(false); setServicesOpen(false); setMoreOpen(false); }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { services: [], posts: [] };
    return {
      services: services.filter((s) => `${s.name} ${s.primaryKeyword} ${s.heroText}`.toLowerCase().includes(q)).slice(0, 4),
      posts: blogPosts.filter((p) => `${p.title} ${p.excerpt} ${p.category} ${p.primaryKeyword}`.toLowerCase().includes(q)).slice(0, 4),
    };
  }, [query]);

  const closeSearch = () => { setSearchOpen(false); setQuery(""); };
  const go = (to: string) => { closeSearch(); setMobileOpen(false); navigate(to); };

  return (
    <>
      <div className="bg-earth-dark text-primary-foreground">
        <div className="section-shell flex min-h-9 items-center justify-between gap-4 py-1 text-[11px]">
          <a href={BUSINESS.directionsUrl} target="_blank" rel="noreferrer" className="flex min-h-8 items-center gap-1.5 text-primary-foreground/75 hover:text-primary-foreground"><MapPin className="h-3.5 w-3.5" /><span className="hidden sm:inline">{BUSINESS.address}</span><span className="sm:hidden">Van Dyke Ave, Detroit</span></a>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-primary-foreground/65 md:flex"><Clock className="h-3.5 w-3.5" />Mon–Fri, 9–5</span>
            <a href={BUSINESS.phoneHref} className="flex min-h-8 items-center gap-1.5 font-semibold"><Phone className="h-3.5 w-3.5" />{BUSINESS.phoneDisplay}</a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="section-shell relative flex min-h-[80px] items-center justify-between">
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button type="button" onClick={() => setServicesOpen(!servicesOpen)} aria-expanded={servicesOpen} className="flex min-h-11 items-center gap-1 text-sm font-medium text-foreground/75 hover:text-foreground">Services <ChevronDown className="h-3.5 w-3.5" /></button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="absolute left-0 top-full w-[680px] max-w-[80vw] rounded-lg border border-border bg-card p-6 shadow-xl">
                    <div className="grid grid-cols-2 gap-x-7 gap-y-2">
                      {services.map((service) => <Link key={service.slug} to={service.path} onClick={() => setServicesOpen(false)} className="rounded-md px-3 py-2.5 hover:bg-muted"><span className="block text-sm font-semibold text-foreground">{service.name}</span><span className="mt-0.5 block text-xs text-muted-foreground">Detroit service on Van Dyke</span></Link>)}
                    </div>
                    <Link to="/services" onClick={() => setServicesOpen(false)} className="mt-4 inline-flex min-h-11 items-center border-t border-border pt-3 text-sm font-semibold text-primary">View all services</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
              <button type="button" onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen} className="flex min-h-11 items-center gap-1 text-sm font-medium text-foreground/75 hover:text-foreground">More <ChevronDown className="h-3.5 w-3.5" /></button>
              <AnimatePresence>{moreOpen && <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="absolute left-0 top-full w-64 rounded-lg border border-border bg-card p-3 shadow-xl">{companyLinks.map((link) => <Link key={link.to} to={link.to} onClick={() => setMoreOpen(false)} className="block rounded-md px-3 py-2.5 text-sm text-foreground/75 hover:bg-muted hover:text-primary">{link.label}</Link>)}</motion.div>}</AnimatePresence>
            </div>
            <Link to="/blog" className="flex min-h-11 items-center text-sm font-medium text-foreground/75 hover:text-foreground">Blog</Link>
            <Link to="/about" className="flex min-h-11 items-center text-sm font-medium text-foreground/75 hover:text-foreground">About</Link>
          </nav>

          <Link to="/" aria-label={`${BUSINESS.name} home`} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-md bg-card p-1 sm:left-6 lg:left-1/2 lg:-translate-x-1/2">
            <img src={logoAsset.url} alt="Sales & Service Tire & Suspension Inc. shield logo" width="68" height="68" className="h-[68px] w-[68px] object-contain" />
          </Link>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={() => setSearchOpen(!searchOpen)} aria-expanded={searchOpen} aria-label="Search services and guides" className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-foreground/65 hover:bg-muted hover:text-foreground"><Search className="h-5 w-5" /></button>
            <Link to="/book" className="button-primary hidden !min-h-10 !px-4 !py-2 sm:inline-flex"><CalendarDays className="h-4 w-4" />Book</Link>
            <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open menu" className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-foreground lg:hidden"><Menu className="h-6 w-6" /></button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-border">
              <div className="section-shell py-5">
                <label htmlFor="site-search" className="sr-only">Search services and guides</label>
                <div className="flex items-center rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring">
                  <Search className="ml-4 h-5 w-5 text-muted-foreground" />
                  <input id="site-search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “alignment”, “flat tire”, or “brakes”" className="min-h-12 flex-1 bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
                  <button type="button" onClick={closeSearch} aria-label="Close search" className="flex min-h-11 min-w-11 items-center justify-center text-muted-foreground"><X className="h-5 w-5" /></button>
                </div>
                {query.trim() && <div className="mt-4 grid max-h-[55vh] gap-5 overflow-y-auto md:grid-cols-2">
                  <div><p className="eyebrow mb-2">Services</p>{results.services.map((service) => <button key={service.slug} type="button" onClick={() => go(service.path)} className="flex min-h-14 w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-muted"><MapPin className="h-4 w-4 text-primary" /><span className="text-sm font-medium">{service.name}</span></button>)}{!results.services.length && <p className="px-3 text-sm text-muted-foreground">No matching services.</p>}</div>
                  <div><p className="eyebrow mb-2">Guides</p>{results.posts.map((post) => <button key={post.slug} type="button" onClick={() => go(`/blog/${post.slug}`)} className="flex min-h-14 w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-muted"><FileText className="h-4 w-4 shrink-0 text-primary" /><span className="line-clamp-2 text-sm font-medium">{post.title}</span></button>)}{!results.posts.length && <p className="px-3 text-sm text-muted-foreground">No matching guides.</p>}</div>
                </div>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen && <div className="fixed inset-0 z-[60] lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setMobileOpen(false)} className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
          <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }} className="absolute inset-y-0 right-0 w-[min(88vw,380px)] overflow-y-auto bg-card p-6 shadow-2xl" aria-label="Mobile navigation">
            <div className="flex items-center justify-between"><img src={logoAsset.url} alt="" className="h-16 w-16" /><button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="flex min-h-11 min-w-11 items-center justify-center"><X className="h-6 w-6" /></button></div>
            <nav className="mt-6 space-y-6">
              <div><Link to="/services" onClick={() => setMobileOpen(false)} className="font-display text-2xl font-semibold">Services</Link><div className="mt-2 grid gap-1">{services.map((s) => <Link key={s.slug} to={s.path} onClick={() => setMobileOpen(false)} className="flex min-h-11 items-center border-b border-border/70 text-sm text-muted-foreground">{s.name}</Link>)}</div></div>
              <div className="grid gap-1">{[{ to: "/blog", label: "Blog" }, { to: "/about", label: "About" }, ...companyLinks].map((l) => <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="flex min-h-11 items-center border-b border-border/70 text-sm font-medium">{l.label}</Link>)}</div>
              <Link to="/book" onClick={() => setMobileOpen(false)} className="button-primary w-full"><CalendarDays className="h-4 w-4" />Request appointment</Link>
              <a href={BUSINESS.phoneHref} className="button-secondary w-full"><Phone className="h-4 w-4" />{BUSINESS.phoneDisplay}</a>
            </nav>
          </motion.aside>
        </div>}
      </AnimatePresence>
    </>
  );
};

export default Header;
