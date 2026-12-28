import logoShield from "./logo-shield.png.asset.json";
import alignment from "./hero-alignment.webp.asset.json";
import tires from "./hero-tires.webp.asset.json";
import truck from "./hero-truck.webp.asset.json";
import brakes from "./service-brakes.webp.asset.json";
import suspension from "./service-suspension.webp.asset.json";
import tireRepair from "./service-tire-repair.webp.asset.json";
import diagnostics from "./service-diagnostics.webp.asset.json";
import fleet from "./fleet-service.webp.asset.json";
import roadside from "./roadside-truck.webp.asset.json";
import about from "./about-workshop.webp.asset.json";
import maintenance from "./maintenance-plan.webp.asset.json";

// Asset paths are served by Lovable, not by external hosts such as Render.
// Keep the generated pointers intact and resolve them against the public host.
export const resolveAssetUrl = (url: string) =>
  url.startsWith("/__l5e/assets-v1/")
    ? new URL(url, "https://salesandservice-sample.lovable.app").href
    : url;

export const logoAsset = { ...logoShield, url: resolveAssetUrl(logoShield.url) };

const images: Record<string, { url: string; alt: string }> = {
  alignment: { url: alignment.url, alt: "SUV with alignment targets on a wheel-alignment rack" },
  tires: { url: tires.url, alt: "New tires and mounted wheels in a tire workshop" },
  truck: { url: truck.url, alt: "Semi truck positioned for commercial tire service" },
  brakes: { url: brakes.url, alt: "Brake rotor and caliper exposed during a brake inspection" },
  suspension: { url: suspension.url, alt: "Coil spring, strut, and suspension components beneath a vehicle" },
  tireRepair: { url: tireRepair.url, alt: "Tire mounted on a tire-changing machine for puncture repair" },
  diagnostics: { url: diagnostics.url, alt: "Automotive diagnostic tablet connected beside an open engine bay" },
  fleet: { url: fleet.url, alt: "Commercial work vans in a fleet maintenance bay" },
  roadside: { url: roadside.url, alt: "Heavy-duty service truck assisting a semi tractor with tire service" },
  about: { url: about.url, alt: "Independent automotive workshop with vehicle lifts and tire racks" },
  maintenance: { url: maintenance.url, alt: "Four wheels arranged beside a lift for tire rotation" },
};

export const getImage = (key: string) => {
  const image = images[key] || images.alignment;
  return { ...image, url: resolveAssetUrl(image.url) };
};
