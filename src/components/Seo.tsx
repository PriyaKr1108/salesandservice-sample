import { Helmet } from "react-helmet-async";
import { BUSINESS, shopSchema } from "@/data/business";

type SeoProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  schema?: Record<string, unknown>[];
};

const Seo = ({ title, description, path, image, type = "website", schema = [] }: SeoProps) => {
  const graph = [shopSchema, ...schema];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={path} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={path} />
      <meta property="og:site_name" content={BUSINESS.name} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
      <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>
    </Helmet>
  );
};

export default Seo;
