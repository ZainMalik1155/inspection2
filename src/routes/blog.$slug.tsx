import { Link, Navigate, useParams } from "react-router-dom";
import { PageShell } from "@/components/site/PageShell";
import { posts } from "./blog";
import { ArrowLeft } from "lucide-react";
import detail from "@/assets/inspection-detail.jpg";

export function PostPage() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <PageShell>
      <article className="px-3 md:px-5 pt-28">
        <div className="max-w-4xl mx-auto">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to journal</Link>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-brass">{post.cat} · {post.read}</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95] text-balance">{post.title}</h1>
        </div>
        <div className="max-w-6xl mx-auto mt-12 rounded-[2rem] overflow-hidden">
          <img src={detail} alt="" className="w-full aspect-[16/8] object-cover" />
        </div>
        <div className="max-w-3xl mx-auto mt-12 prose-content space-y-6 font-serif text-lg leading-relaxed">
          <p>Every property tells a story. The question every inspector should answer is: <em>what story is this home about to tell its next owner?</em></p>
          <p>In this article, we walk through the most important considerations from a builder's perspective — the things we look for not because they're on a checklist, but because we've installed, repaired, and rebuilt them ourselves.</p>
          <h2 className="font-display text-3xl mt-10">Where we start</h2>
          <p>The roof, the panel, and the plumbing manifold tell us most of what we need to know in the first thirty minutes. From there, the rest of the inspection is verification.</p>
          <h2 className="font-display text-3xl mt-10">What you should expect</h2>
          <p>A clear, photo-rich digital report delivered the same day, plus a guided walkthrough of the property in plain English — no jargon, no scare tactics, no upsell.</p>
        </div>
      </article>
      <div className="mt-24" />
    </PageShell>
  );
}
