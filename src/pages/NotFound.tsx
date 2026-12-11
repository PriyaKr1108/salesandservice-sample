import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();
  return (
    <Layout>
      <Helmet><title>Page Not Found | Sales & Service</title><meta name="robots" content="noindex" /></Helmet>
      <section className="section-shell flex min-h-[55vh] flex-col items-start justify-center py-16"><p className="eyebrow">404 · {location.pathname}</p><h1 className="mt-3 font-display text-5xl font-semibold">This road does not lead to a page.</h1><p className="mt-4 max-w-lg text-muted-foreground">Return home or explore our tire, alignment, brake, suspension, and repair services.</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/" className="button-primary"><ArrowLeft className="h-4 w-4" />Back home</Link><Link to="/services" className="button-secondary">View services</Link></div></section>
    </Layout>
  );
};

export default NotFound;
