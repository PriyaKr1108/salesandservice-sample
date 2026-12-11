import { useMemo, useState } from "react";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";
import CtaSection from "@/components/CtaSection";
import { blogPosts } from "@/data/blog";
import { getImage } from "@/assets/assets";

const BlogPage = () => {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(blogPosts.map((post) => post.category)))];
  const filtered = useMemo(() => category === "All" ? blogPosts : blogPosts.filter((post) => post.category === category), [category]);

  return (
    <Layout>
      <Seo title="Detroit Auto Care Blog | Sales & Service" description="Clear Detroit auto care guides for tires, brakes, alignment, suspension, fleet maintenance, potholes, and winter driving from Sales & Service." path="/blog" image={getImage("maintenance").url} schema={[{ "@type": "Blog", name: "Detroit auto care guides", url: "/blog", blogPost: blogPosts.map((post) => ({ "@type": "BlogPosting", headline: post.title, url: `/blog/${post.slug}`, datePublished: post.date })) }]} />
      <PageHero eyebrow="Blog" title="Straight Answers for Detroit Car Problems" text="Short, useful guides for the sounds, shakes, and tire trouble that interrupt your day." imageKey="maintenance" />
      <section className="section-shell py-8"><div className="flex flex-wrap gap-2" aria-label="Filter articles by topic">{categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition ${category === item ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>{item}</button>)}</div></section>
      <section className="section-shell pb-16 md:pb-20"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((post) => <BlogCard key={post.slug} post={post} />)}</div></section>
      <CtaSection title="Need more than general guidance?" text="Tell us what your vehicle is doing. An inspection turns general information into a useful next step." />
    </Layout>
  );
};

export default BlogPage;
