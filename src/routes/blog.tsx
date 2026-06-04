import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { CTABanner } from "@/components/CTABanner";
import students from "@/assets/students.jpg";
import campus from "@/assets/campus.jpg";
import building from "@/assets/building.jpg";
import { ArrowRight, Calendar } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Ambassadors College" },
      { name: "description", content: "Stories, news and announcements from the Ambassadors College community." },
      { property: "og:title", content: "Ambassadors College Blog" },
      { property: "og:description", content: "Stories from the Ambassadors College community." },
      { property: "og:image", content: students },
    ],
  }),
  component: Blog,
});

const posts = [
  {
    slug: "inter-house-sports-2026",
    title: "Inter-House Sports lights up the new term",
    excerpt: "Four houses, hundreds of athletes, and a campus alive with cheers — our annual sports festival proved once again why community matters.",
    date: "March 14, 2026",
    tag: "Student Life",
    image: students,
  },
  {
    slug: "speech-and-prize-giving",
    title: "Speech & Prize-Giving honours our top scholars",
    excerpt: "A celebration of academic distinction and character, with awards across all subject areas and year groups.",
    date: "February 02, 2026",
    tag: "Academics",
    image: campus,
  },
  {
    slug: "assessment-day-guide",
    title: "Admissions: what to expect on assessment day",
    excerpt: "A walk-through of our same-day entrance examination — what to bring, how it's marked, and what comes next.",
    date: "January 18, 2026",
    tag: "Admissions",
    image: building,
  },
  {
    slug: "customised-notebook-programme",
    title: "Inside our customised notebook programme",
    excerpt: "Why every student writes in the same books — and how it shapes a shared standard of presentation across the school.",
    date: "December 09, 2025",
    tag: "Inside the school",
    image: campus,
  },
  {
    slug: "open-day-reflections",
    title: "PTA reflections from the last open day",
    excerpt: "Parents and teachers met to discuss progress, raise concerns and shape the term ahead. Highlights from the conversation.",
    date: "November 22, 2025",
    tag: "Community",
    image: building,
  },
  {
    slug: "cms-template",
    title: "Blog CMS template: headline, excerpt and article layout",
    excerpt: "A reusable editorial template showing how future CMS-backed posts can look, with placeholder copy ready to replace.",
    date: "October 04, 2025",
    tag: "Template",
    image: students,
  },
];

function Blog() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname !== "/blog") return <Outlet />;

  const [featured, ...rest] = posts;
  return (
    <>
      <section className="pt-40 pb-16">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">Journal</div>
            <h1 className="font-display text-5xl md:text-7xl max-w-3xl leading-[1]">
              News, stories and notes from the college.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6">
        <Reveal>
          <article className="group grid lg:grid-cols-2 gap-10 items-center bg-card border border-border rounded-3xl overflow-hidden hover-lift">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden">
              <img src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            </div>
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-muted-foreground">
                <span className="text-primary font-medium">{featured.tag}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {featured.date}</span>
              </div>
              <h2 className="mt-5 font-display text-3xl md:text-4xl leading-tight">{featured.title}</h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
              <Link to="/blog/$slug" params={{ slug: featured.slug }} className="mt-8 story-link inline-flex items-center gap-2 text-primary font-medium">
                Read article <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </Reveal>
      </section>

      <section className="container mx-auto px-6 py-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <Link to="/blog/$slug" params={{ slug: p.slug }} className="group h-full flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover-lift">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-muted-foreground">
                  <span className="text-primary font-medium">{p.tag}</span>
                  <span>{p.date}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-tight">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
                <span className="mt-5 text-primary text-sm font-medium inline-flex items-center gap-2">
                  Read more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <CTABanner />
    </>
  );
}
