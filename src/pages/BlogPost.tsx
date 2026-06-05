import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Reveal } from "@/components/Reveal";
import { CTABanner } from "@/components/CTABanner";
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Facebook, Linkedin } from "lucide-react";
import { posts } from "@/data/posts";
import NotFound from "@/pages/NotFound";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{post.title} — Ambassadors College</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article>
        <header className="pt-36 pb-12 bg-secondary/40">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="h-4 w-4" /> Back to the journal
              </Link>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <span className="text-primary font-medium">{post.tag}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {post.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readTime}</span>
              </div>
              <h1 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">{post.title}</h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-3xl leading-relaxed">{post.excerpt}</p>
              <div className="mt-10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display">
                  {post.author.split(" ").map((n) => n[0]).slice(-2).join("")}
                </div>
                <div>
                  <div className="font-medium">{post.author}</div>
                  <div className="text-xs text-muted-foreground tracking-[0.15em] uppercase">{post.authorRole}</div>
                </div>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="container mx-auto px-6 -mt-2">
          <Reveal>
            <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-elegant aspect-[16/9]">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </Reveal>
        </div>

        <div className="container mx-auto px-6 py-20">
          <div className="max-w-3xl mx-auto grid lg:grid-cols-[1fr_auto] gap-12 items-start">
            <Reveal>
              <div className="prose-editorial space-y-7 text-lg leading-[1.85] text-foreground/85">
                {post.body.map((para, i) => (
                  <p key={i} className={i === 0 ? "first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9]" : ""}>
                    {para}
                  </p>
                ))}
                <hr className="my-12 border-border" />
                <p className="text-muted-foreground italic">
                  Have a story to share? Write to us — we love to feature voices from across the
                  Ambassadors community.
                </p>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <aside className="lg:sticky lg:top-32 flex lg:flex-col gap-3 items-center">
                <span className="hidden lg:flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  <Share2 className="h-3.5 w-3.5" /> Share
                </span>
                {[Twitter, Facebook, Linkedin].map((Icon, i) => (
                  <button key={i} className="w-11 h-11 rounded-full border border-border text-foreground/60 hover:text-primary hover:border-primary hover-lift flex items-center justify-center transition-colors">
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </aside>
            </Reveal>
          </div>
        </div>
      </article>

      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
              <h2 className="font-display text-3xl md:text-4xl">Keep reading.</h2>
              <Link to="/blog" className="story-link text-primary font-medium">View all articles</Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <Link
                  to={`/blog/${p.slug}`}
                  className="group block bg-card border border-border rounded-2xl overflow-hidden hover-lift h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-muted-foreground">
                      <span className="text-primary font-medium">{p.tag}</span>
                      <span>{p.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl leading-tight">{p.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
