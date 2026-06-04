import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { CTABanner } from "@/components/CTABanner";
import building from "@/assets/building.asset.json";
import { GraduationCap, FlaskConical, Globe2, Music, Trophy, Heart, BookOpen, Microscope, Laptop, CheckCircle2, NotebookPen, Store } from "lucide-react";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics — Ambassadors College" },
      { name: "description", content: "Junior and senior secondary curriculum, co-curricular activities and the academic life at Ambassadors College." },
      { property: "og:title", content: "Academics at Ambassadors College" },
      { property: "og:description", content: "Curriculum and student life at Ambassadors College, Ile-Ife." },
      { property: "og:image", content: building.url },
    ],
  }),
  component: Academics,
});

const juniorSubjects = [
  "English Language", "Mathematics", "Basic Science", "Basic Technology",
  "Agricultural Science", "Home Economics", "Physical & Health Education",
  "Social Studies", "Civic Education", "Yoruba", "French",
  "Fine Art", "Music", "History", "Data Processing", "Pre-Vocational Studies",
];

const seniorSubjects = [
  "English Language", "Mathematics", "Physics", "Chemistry", "Biology",
  "Literature in English", "Geography", "Agricultural Science",
  "Christian Religious Studies", "Economics", "Further Mathematics",
  "Government", "Data Processing", "French", "Yoruba", "Civics",
  "Book-Keeping", "Fine-Arts",
];

function Academics() {
  return (
    <>
      <section className="relative pt-40 pb-20">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="max-w-3xl">
              <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">Academics</div>
              <h1 className="font-display text-5xl md:text-7xl leading-[1]">
                A challenging curriculum, taught with care.
              </h1>
              <p className="mt-8 text-lg text-muted-foreground max-w-2xl">
                Students are evaluated termly through tests, projects, class work and terminal
                examinations, with cumulative scores carried into subsequent terms.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-24 grid lg:grid-cols-2 gap-8">
        <Reveal>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs tracking-[0.25em] uppercase text-muted-foreground">Tier I</div>
                <h2 className="font-display text-2xl">Junior Secondary</h2>
              </div>
            </div>
            <p className="text-muted-foreground mb-6">
              Promotion requires a minimum of 50% of total marks obtainable. Concludes with the JSCE.
            </p>
            <ul className="flex flex-wrap gap-2">
              {juniorSubjects.map((s) => (
                <li key={s} className="text-sm px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground">{s}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-10 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-lg bg-primary-foreground/15 flex items-center justify-center">
                <FlaskConical className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs tracking-[0.25em] uppercase opacity-70">Tier II</div>
                <h2 className="font-display text-2xl">Senior Secondary</h2>
              </div>
            </div>
            <p className="opacity-80 mb-6">
              Students must obtain at least seven credits including English, Mathematics and five core
              subjects in their area of major. Concludes with the SSCE.
            </p>
            <ul className="flex flex-wrap gap-2">
              {seniorSubjects.map((s) => (
                <li key={s} className="text-sm px-3 py-1.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20">{s}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl max-w-2xl">Beyond the classroom.</h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Each session students take part in inter-house sports, speech and prize-giving,
              open days, excursions and a host of student-led clubs.
            </p>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Trophy, t: "Inter-House Sports" },
              { icon: Music, t: "School Choir" },
              { icon: Globe2, t: "Press & Debate" },
              { icon: Heart, t: "Drama Club" },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 80}>
                <div className="bg-card border border-border rounded-xl p-6 hover-lift">
                  <c.icon className="h-6 w-6 text-primary mb-4" />
                  <div className="font-display text-lg">{c.t}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-4">Facilities</div>
            <h2 className="font-display text-4xl md:text-5xl">Rooms built for inquiry.</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { icon: Microscope, t: "Science laboratories", d: "Well-equipped Physics, Chemistry and Biology labs supporting the SSCE practicals and a culture of hands-on enquiry." },
            { icon: Laptop, t: "Computer laboratory", d: "A dedicated computer lab introduces students to contemporary information technology and creative digital practice." },
            { icon: BookOpen, t: "Library", d: "A growing collection where students read and study during free periods, with continued investment toward an outstanding standard." },
          ].map((f, i) => (
            <Reveal key={f.t} delay={i * 100}>
              <div className="bg-card border border-border rounded-2xl p-8 hover-lift h-full">
                <f.icon className="h-6 w-6 text-primary mb-5" />
                <h3 className="font-display text-xl mb-3">{f.t}</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ASSESSMENT */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-14">
          <Reveal>
            <div className="text-xs tracking-[0.3em] uppercase opacity-70 mb-4">Continuous assessment</div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Progress measured term by term.
            </h2>
            <p className="mt-6 opacity-85 leading-relaxed">
              Performance is monitored through tests, projects, assignments, class work and terminal
              examinations. Cumulative scores carry forward into subsequent terms.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {[
                "Junior school promotion: minimum 50% of total marks obtainable.",
                "Senior school: at least 7 credits including English, Mathematics + 5 core subjects in major.",
                "Periodic tests feed continuous assessment scores each term.",
                "Mid-term reports issued in person on Open Day.",
              ].map((r) => (
                <li key={r} className="flex gap-3 items-start border-b border-primary-foreground/15 pb-4">
                  <CheckCircle2 className="h-5 w-5 text-[color:var(--gold)] shrink-0 mt-0.5" />
                  <span className="opacity-90">{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* NOTEBOOKS & VENTURES */}
      <section className="container mx-auto px-6 py-24 grid md:grid-cols-2 gap-6">
        <Reveal>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 h-full hover-lift">
            <NotebookPen className="h-6 w-6 text-primary mb-5" />
            <h3 className="font-display text-2xl mb-3">Customised notebooks</h3>
            <p className="text-foreground/80 leading-relaxed">
              The school has its own customised notebooks. All students are expected to buy their
              notebooks — including exercise books for tests — from the school. No outside
              notebooks are accommodated, so every page across the school carries the same
              standard of presentation.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-10 h-full hover-lift">
            <Store className="h-6 w-6 text-[color:var(--gold)] mb-5" />
            <h3 className="font-display text-2xl mb-3">School ventures</h3>
            <p className="opacity-85 leading-relaxed">
              Our in-house venture stocks the materials students need — school uniform, customised
              notebooks, textbooks and cortina sandals — so parents can complete preparation in
              one place at school-approved standards.
            </p>
          </div>
        </Reveal>
      </section>

      <CTABanner />
    </>
  );
}
