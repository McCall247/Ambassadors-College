import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen, Award, Users, Sparkles, Plane, Scissors, Home as HomeIcon, FlaskConical, Church, Trophy } from "lucide-react";
import students from "@/assets/students.asset.json";
import campus from "@/assets/campus.asset.json";
import building from "@/assets/building.asset.json";
import banner from "@/assets/ambassadors-banner.jpg";
import life1 from "@/assets/student-life-1.jpg";
import life2 from "@/assets/student-life-2.jpg";
import life3 from "@/assets/student-life-3.jpg";
import portrait1 from "@/assets/portrait-1.asset.json";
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

const marqueeWords = [
  "Pursuit of Excellence",
  "Established 1993",
  "Faith · Discipline · Distinction",
  "Boarding & Day",
  "JSCE · SSCE",
  "Christian Co-Educational",
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden grain">
        <div className="absolute inset-0">
          <img src={students.url} alt="Ambassadors College students at assembly" className="w-full h-full object-cover ken-burns" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/30 to-primary/95" />
        </div>
        <div className="relative container mx-auto px-6 pb-24 pt-40 text-primary-foreground">
          <div className="max-w-4xl">
            <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 backdrop-blur-sm text-xs tracking-[0.2em] uppercase mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Est. 1993 · Ile-Ife
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[8rem] font-medium leading-[0.92] tracking-tight animate-fade-up">
              The pursuit of <em className="italic text-[color:var(--gold)]">excellence</em>
              <br className="hidden md:block" /> begins here.
            </h1>
            <div className="mt-10 grid md:grid-cols-2 gap-10 items-end animate-fade-up" style={{ animationDelay: "200ms" }}>
              <p className="max-w-md text-lg opacity-90">
                A Christian co-educational secondary school shaping morally upright,
                academically distinguished leaders for Nigeria and the world.
              </p>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link to="/admissions" className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-foreground text-primary font-medium hover-lift">
                  Apply for Admission
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/about" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* scroll hint */}
        <div className="absolute bottom-6 right-6 hidden md:flex items-center gap-3 text-primary-foreground/70 text-[11px] tracking-[0.3em] uppercase rotate-0">
          <span className="h-px w-12 bg-primary-foreground/40" /> scroll
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="border-y border-border bg-card py-6 overflow-hidden">
        <div className="marquee">
          <div className="marquee-track">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <div key={i} className="flex items-center gap-16 shrink-0">
                <span className="font-display text-2xl md:text-3xl text-primary/80 italic">{w}</span>
                <span className="text-[color:var(--gold)]">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border">
        <div className="container mx-auto px-6 py-20 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { k: "30+", v: "Years of excellence" },
            { k: "38", v: "Subjects offered" },
            { k: "9–16", v: "Ages welcomed" },
            { k: "4", v: "Continents visited" },
          ].map((s, i) => (
            <Reveal key={s.v} delay={i * 100}>
              <div>
                <div className="font-display text-5xl md:text-6xl text-primary tracking-tight">{s.k}</div>
                <div className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">{s.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PRINCIPAL'S WELCOME */}
      <section className="container mx-auto px-6 py-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="img-zoom rounded-3xl overflow-hidden aspect-[4/5] shadow-elegant">
              <img src={portrait1.url} alt="Principal of Ambassadors College" className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-7 lg:pl-8">
            <div className="eyebrow mb-5">Welcome from the Principal</div>
            <p className="font-display text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.15] text-foreground">
              "We believe in <span className="italic text-primary">high standards</span> in every part of school life — and we put our students at the centre of teaching and learning. Every student matters."
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="accent-rule" />
              <div>
                <div className="font-display text-lg">Mr. S. O. Omoyewi</div>
                <div className="text-xs tracking-[0.25em] uppercase text-muted-foreground mt-1">Principal · Ambassadors College</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-secondary/40 py-28">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
              <div className="max-w-2xl">
                <div className="eyebrow mb-4">What we stand for</div>
                <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
                  A complete education — <em className="italic text-primary">mind, character, and faith</em>.
                </h2>
              </div>
              <Link to="/about" className="story-link text-primary font-medium inline-flex items-center gap-2 text-sm">
                Read our philosophy <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, t: "Academic rigour", d: "A challenging curriculum across the sciences, arts and commercial subjects, anchored by a culture of inquiry and continuous assessment." },
              { icon: Award, t: "Character & conduct", d: "Christian values of love, faith, fairness, honesty and holiness — woven through every part of school life and every student's day." },
              { icon: Users, t: "Community", d: "A co-educational family of students, parents and teachers committed to one another, to the school motto and to the world beyond our gates." },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 120}>
                <div className="group relative h-full bg-card border border-border rounded-2xl p-8 hover-lift overflow-hidden">
                  <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <p.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl mb-3">{p.t}</h3>
                    <p className="text-muted-foreground leading-relaxed">{p.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SPLIT FEATURE — HERITAGE */}
      <section className="py-28">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="img-zoom relative">
                <img src={building.url} alt="Ambassadors College classroom block" className="rounded-3xl shadow-elegant w-full aspect-[4/5] object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-6 hidden md:block bg-primary text-primary-foreground rounded-2xl p-6 max-w-[240px] shadow-elegant">
                <div className="font-display text-4xl">1993</div>
                <div className="text-xs uppercase tracking-[0.25em] opacity-80 mt-2">Founded by six<br/>educationists</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div>
              <div className="eyebrow mb-4">Our heritage</div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight mb-8">
                Three decades of shaping <em className="italic text-primary">young minds</em>.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Ambassadors College was established on October 4, 1993 by three couples — educationists,
                professionals and Christian leaders — burdened by the decadence in Nigeria's educational system.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10">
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

      {/* WHAT WE OFFER */}
      <section className="bg-primary text-primary-foreground py-28 relative overflow-hidden">
        <div className="absolute -top-48 -left-48 w-[600px] h-[600px] rounded-full bg-[color:var(--gold)]/10 blur-3xl" />
        <div className="relative container mx-auto px-6">
          <Reveal>
            <div className="max-w-2xl mb-16">
              <div className="text-[11px] tracking-[0.32em] uppercase text-[color:var(--gold)] mb-4">What we offer</div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
                Far more than <em className="italic">a classroom</em>.
              </h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-primary-foreground/10 border border-primary-foreground/10 rounded-3xl overflow-hidden">
            {[
              { icon: FlaskConical, t: "Science & ICT labs", d: "Well-equipped Physics, Chemistry, Biology and Computer laboratories supporting hands-on enquiry." },
              { icon: HomeIcon, t: "Boarding facilities", d: "Separate, supervised hostels for male and female students with a full-time matron and house master." },
              { icon: Scissors, t: "Vocational training", d: "Sewing, hairdressing, barbing, bead-making and cake-making — practical, lifelong skills." },
              { icon: Plane, t: "International excursions", d: "Summer programmes to the United Kingdom, Italy, China and Benin Republic." },
              { icon: Church, t: "Spiritual formation", d: "Christian principles of love, faith, fairness, honesty and holiness — taught and lived." },
              { icon: Trophy, t: "Sports & clubs", d: "Inter-house sports, Press Club, Drama Club, School Choir, Literary & Debate Society." },
            ].map((o, i) => (
              <Reveal key={o.t} delay={i * 80}>
                <div className="group bg-primary p-8 lg:p-10 h-full hover:bg-primary-foreground/5 transition-colors">
                  <o.icon className="h-6 w-6 text-[color:var(--gold)] mb-6" />
                  <h3 className="font-display text-xl mb-3">{o.t}</h3>
                  <p className="text-sm opacity-80 leading-relaxed">{o.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY COLLAGE */}
      <section className="container mx-auto px-6 py-28">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <div className="eyebrow mb-4">Life on campus</div>
              <h2 className="font-display text-4xl md:text-5xl max-w-xl leading-tight">
                Glimpses of a day at Ambassadors.
              </h2>
            </div>
            <Link to="/student-life" className="story-link text-primary font-medium inline-flex items-center gap-2 text-sm">
              See student life <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-12 gap-4 md:gap-5">
          <Reveal className="col-span-12 md:col-span-7">
            <div className="img-zoom rounded-2xl overflow-hidden aspect-[16/11]">
              <img src={banner} alt="Ambassadors College students" className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100} className="col-span-6 md:col-span-5">
            <div className="img-zoom rounded-2xl overflow-hidden aspect-[4/5]">
              <img src={life1} alt="Students engaged in learning" className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={150} className="col-span-6 md:col-span-4">
            <div className="img-zoom rounded-2xl overflow-hidden aspect-square">
              <img src={life2} alt="Campus life" className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={200} className="col-span-12 md:col-span-4">
            <div className="img-zoom rounded-2xl overflow-hidden aspect-square">
              <img src={life3} alt="Students at activities" className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={250} className="col-span-12 md:col-span-4">
            <div className="bg-primary text-primary-foreground rounded-2xl p-8 aspect-square flex flex-col justify-between">
              <Quote />
              <div>
                <p className="font-display text-2xl leading-snug italic">"Forward ever, backward never."</p>
                <div className="mt-4 text-xs tracking-[0.3em] uppercase opacity-70">— School anthem</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ANTHEM TEASER */}
      <section className="bg-secondary/40 py-28">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="eyebrow mb-4">School anthem</div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">Sung every morning, lived every day.</h2>
            <Link to="/student-life" className="mt-8 inline-flex items-center gap-2 text-primary font-medium story-link">
              Read all verses <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-7">
            <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-soft">
              <p className="font-display text-xl md:text-2xl leading-relaxed italic text-foreground/85">
                Ambassadors the noble school,<br/>
                Ambassadors the precious school,<br/>
                School founded upon the Solid Rock,<br/>
                Jesus Christ is our Corner Stone,<br/>
                We keep the torch of knowledge,<br/>
                Fueled by the power of Almighty God,<br/>
                Forward ever backward never in Jesus name,<br/>
                <span className="not-italic font-semibold text-primary">Up Ambassadors.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-12 md:p-20 text-primary-foreground grain">
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[color:var(--gold)]/20 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[color:var(--gold)]/10 blur-3xl" />
            <div className="relative max-w-3xl">
              <div className="text-[11px] tracking-[0.32em] uppercase text-[color:var(--gold)] mb-5">Admissions open</div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
                A new session is beginning. <em className="italic">Will yours?</em>
              </h2>
              <p className="mt-8 text-lg opacity-90 max-w-xl">
                We admit children of all races, ethnic groups and creed between the ages of 9 and 16.
                Entrance assessments are marked and released the same day.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/admissions" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-foreground text-primary font-medium hover-lift">
                  Begin Application <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
                  Speak to the Bursar
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Quote() {
  return (
    <svg className="h-8 w-8 text-[color:var(--gold)]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M9.13 8.36C7.13 9.27 6 11.07 6 13.5V18h5v-5H8.5c0-1.5.83-2.67 2.5-3.5l-1.87-1.14zm8 0c-2 .91-3.13 2.71-3.13 5.14V18h5v-5h-2.5c0-1.5.83-2.67 2.5-3.5l-1.87-1.14z"/>
    </svg>
  );
}
