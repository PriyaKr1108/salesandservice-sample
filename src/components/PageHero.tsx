import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { getImage } from "@/assets/assets";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  imageKey: string;
  children?: React.ReactNode;
  parent?: { label: string; to: string };
};

const PageHero = ({ eyebrow, title, text, imageKey, children, parent }: PageHeroProps) => {
  const image = getImage(imageKey);
  return (
    <section className="relative h-[46vh] min-h-[340px] max-h-[500px] overflow-hidden bg-earth-dark">
      <img src={image.url} alt={image.alt} width="1280" height="720" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 hero-vignette" />
      <div className="absolute inset-0 fine-grid opacity-40" />
      <div className="section-shell relative flex h-full flex-col justify-center py-8">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-4 flex min-h-6 items-center gap-2 text-xs text-primary-foreground/70">
            <Link to="/" className="hover:text-primary-foreground">Home</Link>
            {parent && <><ChevronRight className="h-3 w-3" /><Link to={parent.to} className="hover:text-primary-foreground">{parent.label}</Link></>}
            <ChevronRight className="h-3 w-3" /><span aria-current="page" className="text-primary-foreground">{eyebrow}</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[0.98] tracking-tight text-primary-foreground">{title}</h1>
          <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-primary-foreground/80">{text}</p>
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
