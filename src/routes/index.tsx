import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Award, Users, Sparkles } from "lucide-react";
import students from "@/assets/students.asset.json";
import campus from "@/assets/campus.asset.json";
import building from "@/assets/building.asset.json";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ambassadors College — Pursuit of Excellence" },
      { name: "description", content: "A co-educational Christian secondary school in Ile-Ife, Nigeria. Nurturing students academically, morally and spiritually since 1993." },
      { property: "og:title", content: "Ambassadors College — Pursuit of Excellence" },
      { property: "og:description", content: "A co-educational Christian secondary school in Ile-Ife since 1993." },
      { property: "og:image", content: campus.url },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={students.url} alt="Ambassadors College students at assembly" className="w-full h-full object-cover ken-burns" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/30 to-primary/95" />
        </div>
        <div className="relative container mx-auto px-6 pb-24 pt-40 text-primary-foreground">
          <div className="max-w-3xl">
            <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 backdrop-blur-sm text-xs tracking-[0.2em] uppercase mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Est. 1993 · Ile-Ife
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium leading-[0.95] animate-fade-up">
              The pursuit of <em className="italic text-[color:var(--gold)]">excellence</em> begins here.
            </h1>
            <p className="mt-8 max-w-xl text-lg opacity-90 animate-fade-up" style={{ animationDelay: "200ms" }}>
              A Christian co-educational secondary school shaping morally upright,
              academically distinguished leaders for Nigeria and the world.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "400ms" }}>
              <Link to="/contact" className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-foreground text-primary font-medium hover-lift">
                Apply for Admission
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border">
        <div className="container mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { k: "30+", v: "Years of excellence" },
            { k: "20+", v: "Subjects offered" },
            { k: "100%", v: "Faith-based ethos" },
            { k: "JSCE / SSCE", v: "Certification" },
          ].map((s, i) => (
            <Reveal key={s.v} delay={i * 100}>
              <div>
                <div className="font-display text-4xl md:text-5xl text-primary">{s.k}</div>
                <div className="mt-2 text-sm text-muted-foreground tracking-wide">{s.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section className="container mx-auto px-6 py-28">
        <Reveal>
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-4">What we stand for</div>
            <h2 className="font-display text-4xl md:text-5xl">
              A complete education — mind, character, and faith.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { icon: BookOpen, t: "Academic rigour", d: "A challenging curriculum across the sciences, arts and commercial subjects, anchored by a culture of inquiry." },
            { icon: Award, t: "Character & conduct", d: "Christian values of love, faith, fairness, honesty and holiness — woven into every part of school life." },
            { icon: Users, t: "Community", d: "A co-educational family of students, parents and teachers committed to one another and to the school motto." },
          ].map((p, i) => (
            <Reveal key={p.t} delay={i * 120}>
              <div className="group relative h-full bg-card border border-border rounded-2xl p-8 hover-lift">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl mb-3">{p.t}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SPLIT FEATURE */}
      <section className="bg-secondary/40 py-28">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img src={building.url} alt="Ambassadors College classroom block" className="rounded-2xl shadow-elegant w-full" />
              <div className="absolute -bottom-6 -right-6 hidden md:block bg-primary text-primary-foreground rounded-2xl p-6 max-w-[220px] shadow-elegant">
                <div className="font-display text-3xl">1993</div>
                <div className="text-xs uppercase tracking-widest opacity-80 mt-1">Founded by six educationists</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div>
              <div className="text-xs tracking-[0.3em] uppercase text-primary mb-4">Our heritage</div>
              <h2 className="font-display text-4xl md:text-5xl mb-6">
                Three decades of shaping young minds.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Ambassadors College was established on October 4, 1993 by three couples — educationists,
                professionals and Christian leaders — burdened by the decadence in Nigeria's educational system.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Today the college is a co-educational secondary institution with boarding and day options,
                approved by the government and grounded in the philosophy that every child can be trained
                to be of utmost usefulness.
              </p>
              <Link to="/about" className="story-link text-primary font-medium inline-flex items-center gap-2">
                Read our full story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-12 md:p-20 text-primary-foreground">
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[color:var(--gold)]/20 blur-3xl" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-4xl md:text-6xl leading-tight">
                Admissions are open for the new session.
              </h2>
              <p className="mt-6 text-lg opacity-90">
                We admit children of all races, ethnic groups and creed between the ages of 9 and 16.
                Entrance assessments are marked and released the same day.
              </p>
              <Link to="/contact" className="mt-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-foreground text-primary font-medium hover-lift">
                Begin Application <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
