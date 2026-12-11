import { Link } from "react-router-dom";
import { ArrowUpRight, CircleGauge, Disc3, Wrench, Truck, CircleDot, Cog, Settings } from "lucide-react";
import type { Service } from "@/data/services";
import { getImage } from "@/assets/assets";

const icons = { tires: CircleDot, "truck-tires": Truck, suspension: Cog, "wheel-alignment": CircleGauge, brakes: Disc3, "tire-repair": Wrench, "auto-repair": Settings };

const ServiceCard = ({ service }: { service: Service }) => {
  const Icon = icons[service.slug as keyof typeof icons] || Wrench;
  const image = getImage(service.imageKey);
  return (
    <article className="group overflow-hidden rounded-lg border border-border bg-card transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={service.path} className="block">
        <div className="aspect-[16/9] overflow-hidden bg-muted">
          <img src={image.url} alt={image.alt} width="1280" height="720" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </div>
        <div className="p-5">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary"><Icon className="h-5 w-5" /></div>
          <h3 className="font-display text-2xl font-semibold text-foreground">{service.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{service.heroText}</p>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Explore service <ArrowUpRight className="h-4 w-4" /></span>
        </div>
      </Link>
    </article>
  );
};

export default ServiceCard;
