import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarDays, Mail, Phone } from "lucide-react";
import { services } from "@/data/services";
import { BUSINESS } from "@/data/business";

const AppointmentForm = () => {
  const [params] = useSearchParams();
  const requestedService = params.get("service") || "auto-repair";
  const selectedService = requestedService === "membership" ? "Membership question" : requestedService === "fleet" ? "Fleet service" : services.some((s) => s.slug === requestedService) ? requestedService : "auto-repair";
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const serviceName = services.find((s) => s.slug === data.get("service"))?.name || data.get("service");
    const subject = `Appointment request: ${serviceName} — ${data.get("vehicle")}`;
    const body = [
      "New appointment request from the website", "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      `Vehicle: ${data.get("vehicle")}`,
      `Service: ${serviceName}`,
      `Preferred date: ${data.get("date") || "Flexible"}`,
      `Preferred time: ${data.get("time") || "Flexible"}`, "",
      "Symptoms or notes:", data.get("notes") || "None provided", "",
      "Please confirm availability. This request is not a confirmed appointment.",
    ].join("\n");
    setSent(true);
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
      <form onSubmit={submit} className="rounded-lg border border-border bg-card p-6 md:p-8" aria-label="Appointment request form">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-semibold">Full name<input name="name" autoComplete="name" required className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-normal" /></label>
          <label className="text-sm font-semibold">Phone number<input name="phone" type="tel" autoComplete="tel" required className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-normal" /></label>
          <label className="text-sm font-semibold sm:col-span-2">Email address<input name="email" type="email" autoComplete="email" required className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-normal" /></label>
          <label className="text-sm font-semibold">Year, make & model<input name="vehicle" required placeholder="2019 Ford F-150" className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-normal placeholder:text-muted-foreground" /></label>
          <label className="text-sm font-semibold">Service<select name="service" defaultValue={selectedService} className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-normal">{services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}<option value="Membership question">Membership question</option><option value="Fleet service">Fleet service</option></select></label>
          <label className="text-sm font-semibold">Preferred date<input name="date" type="date" min={minDate} className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-normal" /></label>
          <label className="text-sm font-semibold">Preferred time<select name="time" className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-normal"><option value="">Flexible</option><option>Morning</option><option>Afternoon</option></select></label>
          <label className="text-sm font-semibold sm:col-span-2">What is the vehicle doing?<textarea name="notes" rows={4} placeholder="Describe noises, warning lights, tire size, or when the symptom happens." className="mt-2 w-full rounded-md border border-input bg-background p-3 text-sm font-normal placeholder:text-muted-foreground" /></label>
        </div>
        <button type="submit" className="button-primary mt-6 w-full sm:w-auto"><Mail className="h-4 w-4" />Prepare email request</button>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">This opens your email app with the request filled in. Send that email to complete your request. The appointment is confirmed only after the shop replies.</p>
        {sent && <p role="status" className="mt-4 rounded-md bg-accent p-4 text-sm text-accent-foreground">Your request is ready in your email app. Send it to {BUSINESS.email}, or call us if it did not open.</p>}
      </form>
      <aside className="space-y-5">
        <div className="rounded-lg bg-earth-dark p-6 text-primary-foreground"><CalendarDays className="h-6 w-6" /><h2 className="mt-4 font-display text-2xl font-semibold">Prefer to book by phone?</h2><p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">Call during shop hours for the most direct answer about availability.</p><a href={BUSINESS.phoneHref} className="button-light mt-5 w-full"><Phone className="h-4 w-4" />{BUSINESS.phoneDisplay}</a></div>
        <div className="rounded-lg border border-border p-6"><h2 className="font-display text-2xl font-semibold">Shop hours</h2><p className="mt-3 text-sm text-muted-foreground">Monday–Friday: 9 AM–5 PM<br />Saturday–Sunday: Closed</p><p className="mt-4 text-xs text-muted-foreground">Semi-truck tire road service is listed 24 hours. Call to confirm coverage and availability.</p></div>
      </aside>
    </div>
  );
};

export default AppointmentForm;
