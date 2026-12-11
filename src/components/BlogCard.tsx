import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { getImage } from "@/assets/assets";

const BlogCard = ({ post }: { post: BlogPost }) => {
  const image = getImage(post.imageKey);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition hover:shadow-lg">
      <Link to={`/blog/${post.slug}`} className="aspect-[16/9] overflow-hidden bg-muted">
        <img src={image.url} alt={image.alt} width="1280" height="720" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="font-semibold text-primary">{post.category}</span><span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.readTime}</span>
        </div>
        <h3 className="font-display text-2xl font-semibold leading-tight text-foreground"><Link to={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link></h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary">Read guide <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </article>
  );
};

export default BlogCard;
