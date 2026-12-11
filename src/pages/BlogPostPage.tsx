import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Check, Copy, ExternalLink } from "lucide-react";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import CtaSection from "@/components/CtaSection";
import BlogCard from "@/components/BlogCard";
import { blogPosts, getPost } from "@/data/blog";
import { getImage } from "@/assets/assets";
import { BUSINESS } from "@/data/business";
import NotFound from "./NotFound";

const BlogPostPage = () => {
  const { slug = "" } = useParams();
  const post = getPost(slug);
  const [copied, setCopied] = useState(false);
  if (!post) return <NotFound />;
  const image = getImage(post.imageKey);
  const index = blogPosts.findIndex((item) => item.slug === post.slug);
  const related = [1, 2, 3].map((offset) => blogPosts[(index + offset) % blogPosts.length]);

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Layout>
      <Seo title={post.title} description={post.description} path={`/blog/${post.slug}`} image={image.url} type="article" schema={[
        { "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, dateModified: post.date, image: image.url, author: { "@type": "Organization", name: BUSINESS.name }, publisher: { "@id": "/#shop" }, citation: post.sources.map((source) => source.url), about: { "@id": "/#shop" } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "/" },{ "@type": "ListItem", position: 2, name: "Blog", item: "/blog" },{ "@type": "ListItem", position: 3, name: post.title, item: `/blog/${post.slug}` }] },
        { "@type": "FAQPage", mainEntity: post.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      ]} />
      <PageHero eyebrow={post.category} title={post.heroTitle} text={post.description} imageKey={post.imageKey} parent={{ label: "Blog", to: "/blog" }} />
      <div className="section-shell flex flex-wrap items-center justify-between gap-4 border-b border-border py-5 text-xs text-muted-foreground"><div className="flex items-center gap-4"><span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />Updated December 11, 2026</span><span>{post.readTime}</span></div><button type="button" onClick={copyLink} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 font-semibold text-foreground hover:bg-muted">{copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}{copied ? "Link copied" : "Copy article link"}</button></div>

      <article className="section-shell grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="max-w-3xl">
          <p className="border-l-4 border-primary pl-5 text-lg leading-relaxed text-foreground">{post.excerpt} This guide explains what to check and when to ask for an inspection.</p>
          <div className="mt-5 rounded-lg bg-muted p-5"><p className="text-sm font-semibold">Quick takeaways</p><ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2"><li>Describe when the symptom happens.</li><li>Inspect before choosing replacement parts.</li><li>Use the vehicle manufacturer's guidance.</li><li>Put safety ahead of a quick fix.</li></ul></div>
          {post.sections.map((section) => <section key={section.heading} className="mt-10"><h2 className="font-display text-3xl font-semibold leading-tight text-foreground">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-8 text-muted-foreground">{paragraph}</p>)}{section.link && <Link to={section.link.to} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">{section.link.label}<ArrowRight className="h-4 w-4" /></Link>}{section.source !== undefined && <a href={post.sources[section.source].url} target="_blank" rel="noreferrer" className="mt-3 flex min-h-11 items-center gap-2 text-xs font-medium text-muted-foreground hover:text-primary">Source: {post.sources[section.source].publisher}, {post.sources[section.source].title}<ExternalLink className="h-3 w-3" /></a>}</section>)}

          <section className="mt-12 border-t border-border pt-8"><h2 className="font-display text-3xl font-semibold">Sources</h2><p className="mt-2 text-sm text-muted-foreground">General safety and maintenance references. Your vehicle manufacturer's guidance comes first.</p><ol className="mt-5 space-y-4">{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-4 rounded-md border border-border p-4 hover:bg-muted"><span><strong className="block text-sm">{source.publisher}</strong><span className="mt-1 block text-sm text-muted-foreground group-hover:text-primary">{source.title}</span></span><ExternalLink className="mt-1 h-4 w-4 shrink-0 text-primary" /></a></li>)}</ol></section>
        </div>
        <aside className="lg:sticky lg:top-32 lg:self-start"><div className="rounded-lg bg-earth-cream p-5"><p className="eyebrow">Need a diagnosis?</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">General guidance cannot inspect your vehicle. Tell us what it is doing and when it happens.</p><Link to="/book" className="button-primary mt-4 w-full">Request appointment</Link><a href={BUSINESS.phoneHref} className="mt-2 flex min-h-11 items-center justify-center text-sm font-semibold text-primary">or call {BUSINESS.phoneDisplay}</a></div><Link to="/blog" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft className="h-4 w-4" />Back to all guides</Link></aside>
      </article>

      <FaqList faqs={post.faqs} heading="Questions drivers ask" />
      <section className="bg-muted"><div className="section-shell section-pad"><p className="eyebrow mb-2">Keep reading</p><h2 className="display-title mb-8 text-3xl">Related guides</h2><div className="grid gap-6 md:grid-cols-3">{related.map((item) => <BlogCard key={item.slug} post={item} />)}</div></div></section>
      <div className="pt-14"><CtaSection /></div>
    </Layout>
  );
};

export default BlogPostPage;
