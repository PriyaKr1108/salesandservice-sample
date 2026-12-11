import { Link } from "react-router-dom";
import { CalendarDays, Phone } from "lucide-react";
import { logoAsset } from "@/assets/assets";
import { BUSINESS } from "@/data/business";

const SideRail = () => (
  <aside
    aria-label="Logo and quick booking actions"
    className="fixed inset-y-0 left-0 z-[55] hidden w-[76px] flex-col items-center justify-between border-r border-border bg-earth-cream pb-5 pt-11 lg:flex"
  >
    <Link to="/" aria-label={`${BUSINESS.name} home`} className="rounded-md p-1">
      <img
        src={logoAsset.url}
        alt="Sales & Service Tire & Suspension Inc. shield logo"
        width="48"
        height="48"
        className="h-12 w-12 object-contain"
      />
    </Link>

    <Link
      to="/book"
      className="button-primary !rounded-full !px-3 !py-7 rotate-180 [writing-mode:vertical-rl]"
    >
      <CalendarDays className="h-4 w-4 rotate-90" />
      Book now
    </Link>

    <a
      href={BUSINESS.phoneHref}
      aria-label={`Call ${BUSINESS.phoneDisplay}`}
      className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-foreground/55 transition hover:text-primary"
    >
      <Phone className="h-5 w-5" />
    </a>
  </aside>
);

export default SideRail;
