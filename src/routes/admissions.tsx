import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { CTABanner } from "@/components/CTABanner";
import { ArrowRight, Calendar, ClipboardCheck, GraduationCap, Shirt, BookMarked, Heart, Clock } from "lucide-react";
import banner from "@/assets/ambassadors-banner.jpg";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions — Ambassadors College" },
      { name: "description", content: "Admission policy, fees, uniform requirements and school hours at Ambassadors College, Ile-Ife." },
      { property: "og:title", content: "Admissions — Ambassadors College" },
      { property: "og:description", content: "How to apply, fees, uniform and what to expect." },
      { property: "og:image", content: banner },
    ],
  }),
  component: Admissions,
});

const steps = [
  { icon: ClipboardCheck, t: "Obtain a form", d: "Application forms are available at the college bursar's office throughout the admission window." },
  { icon: GraduationCap, t: "Sit the entrance test", d: "Candidates write a written assessment covering English, Mathematics and general aptitude." },
  { icon: Calendar, t: "Same-day results", d: "Scripts are marked immediately after the exam and results released the same day." },
  { icon: Heart, t: "Welcome to the family", d: "Successful candidates complete registration and join the Ambassadors community." },
];

const uniform = [
  { label: "JSS Female", desc: "White blouse taped maroon, maroon (wine) pinafore, brown cortina sandals." },
  { label: "SSS Female", desc: "White blouse taped maroon, maroon skirt, brown cortina sandals." },
  { label: "JSS Male", desc: "White shirt taped maroon, maroon trousers, maroon bow tie, brown cortina sandals." },
  { label: "SSS Male", desc: "White shirt taped maroon, maroon trousers, maroon long tie, brown cortina sandals." },
];

function Admissions() {
  return (
    <>
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 to-background" />
        <div className="relative container mx-auto px-6 grid lg:grid-cols-5 gap-12 items-end">
          <Reveal className="lg:col-span-3">
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">Admissions</div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1]">
              Begin a journey of <em className="italic text-primary">excellence</em>.
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-xl">
              We admit children of all races, ethnic groups and creed — without religious bias —
              between the ages of 9 and 16. The process is open, transparent and rewarding.
            </p>
            <Link to="/contact" className="mt-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover-lift">
              Request a form <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-2">
            <img src={banner} alt="Ambassadors College" className="rounded-2xl shadow-elegant w-full" />
          </Reveal>
        </div>
      </section>

      {/* STEPS */}
      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <h2 className="font-display text-4xl md:text-5xl max-w-xl">Four steps to join us.</h2>
            <p className="text-muted-foreground max-w-sm">
              The college conducts written tests and releases marked results the same day, so
              parents and candidates leave with clarity.
            </p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 100}>
              <div className="group relative h-full bg-card border border-border rounded-2xl p-7 hover-lift">
                <div className="text-xs tracking-[0.3em] text-primary/60">0{i + 1}</div>
                <s.icon className="h-6 w-6 text-primary mt-5" />
                <h3 className="font-display text-xl mt-4">{s.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEES */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="text-xs tracking-[0.3em] uppercase opacity-70 mb-4">School fees</div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Fixed with the everyday family in mind.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-5 opacity-90 leading-relaxed">
              <p>
                Fees for each term are payable on or before the first day of resumption. Fresh
                students are not registered until fees are paid in full.
              </p>
              <p>
                Details of the school bankers and current term fees can be obtained from the
                Secretary or Bursar's office. All payments are made directly to the banks;
                customized tellers are available within the school.
              </p>
              <div className="pt-4 border-t border-primary-foreground/20">
                <Link to="/contact" className="story-link inline-flex items-center gap-2 font-medium">
                  Request the fees breakdown <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* UNIFORM */}
      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="flex items-center gap-3 text-primary mb-5">
            <Shirt className="h-5 w-5" />
            <span className="text-xs tracking-[0.3em] uppercase">Uniform</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl max-w-2xl">Distinctive in white & burgundy.</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            The Ambassadors uniform — purchased exclusively from the school — communicates the
            discipline and pride our students carry into the world.
          </p>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {uniform.map((u, i) => (
            <Reveal key={u.label} delay={i * 90}>
              <div className="relative bg-card border border-border rounded-2xl p-7 h-full hover-lift overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full" />
                <div className="relative">
                  <div className="text-xs tracking-[0.25em] uppercase text-primary mb-3">{u.label}</div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{u.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={300}>
          <p className="mt-8 text-sm text-muted-foreground italic">
            Cardigans are available in three styles — button-down, long-sleeve and short-sleeve —
            for interested students.
          </p>
        </Reveal>
      </section>

      {/* TEXTBOOKS + HOURS + HEALTH */}
      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-6">
          {[
            { icon: BookMarked, t: "Textbooks & notebooks", d: "Customized notebooks must be purchased from the school. Textbook lists are issued by the Secretary — every student is expected to have the complete set before lessons begin." },
            { icon: Clock, t: "School hours", d: "School opens 7:30am. Short break 11:00–11:15am, long break 1:15–2:00pm. Optional lunch is available for day students at a reasonable cost." },
            { icon: Heart, t: "Health & wellbeing", d: "A well-equipped first-aid sickbay handles minor cases on site. Boarders requiring intensive care are taken to medical facilities with bills recovered from parents." },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 120}>
              <div className="bg-card border border-border rounded-2xl p-8 h-full hover-lift">
                <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-5">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl mb-3">{c.t}</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABanner eyebrow="Ready when you are" title={<>Take the next step <em className="italic">today</em>.</>} description="Forms are available at the bursar's office. Tests are written, marked and released the same day — clarity for you and your child without delay." />
    </>
  );
}
