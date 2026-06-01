import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import life1 from "@/assets/student-life-1.jpg";
import life2 from "@/assets/student-life-2.jpg";
import life3 from "@/assets/student-life-3.jpg";
import { Church, Trophy, Scissors, Plane, Home, Users, Music, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/student-life")({
  head: () => ({
    meta: [
      { title: "Student Life — Ambassadors College" },
      { name: "description", content: "Spiritual life, co-curricular activities, vocational training, excursions and boarding at Ambassadors College." },
      { property: "og:title", content: "Student Life at Ambassadors College" },
      { property: "og:description", content: "A vibrant community shaped by faith, sport, craft and discovery." },
      { property: "og:image", content: life1 },
    ],
  }),
  component: StudentLife,
});

const pillars = [
  { icon: Church, t: "Spiritual life", d: "Ambassadors is a Christian school operating on the principles of love, faith, fairness, honesty and holiness. All students participate in the school's religious and spiritual activities; faith outside school is freely practiced." },
  { icon: Trophy, t: "Co-curricular", d: "Inter-house sports, speech and prize-giving, open days and excursions punctuate the session. Weekly clubs include the Press Club, School Choir, Drama Club, Young Jesus Soldiers' Club and the Literary & Debate Society." },
  { icon: Scissors, t: "Vocational training", d: "Students learn practical, lifelong crafts — sewing, hairdressing, barbing, bead-making and cake-making — and are encouraged to become proficient in their chosen vocation." },
  { icon: Plane, t: "International excursions", d: "Our summer excursion programme has taken students to the United Kingdom, Italy, China and Benin Republic — broadening horizons through travel and cultural immersion." },
];

const rules = [
  "Arrive early — assembly begins at 7:30am.",
  "English is the language of school; Yoruba only in Yoruba lessons.",
  "Neat, approved uniform at all times. No cosmetics, trinkets or unauthorized dress.",
  "Cell phones are prohibited on the school premises.",
  "Keep the campus tidy — classrooms, labs, library, dining hall and toilets.",
  "Join an approved club or society. Secret societies and cults are strictly forbidden.",
];

function StudentLife() {
  return (
    <>
      {/* HERO with image collage */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <Reveal className="lg:col-span-7">
              <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">Student Life</div>
              <h1 className="font-display text-5xl md:text-7xl leading-[1]">
                More than a school —<br/>
                <em className="italic text-primary">a community.</em>
              </h1>
              <p className="mt-8 text-lg text-muted-foreground max-w-xl">
                Faith, friendship, sport and service shape the Ambassadors student. From morning
                assembly to evening prep, every part of the day forms character.
              </p>
            </Reveal>
            <Reveal delay={150} className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <img src={life1} alt="Ambassadors students" className="rounded-2xl aspect-[3/4] object-cover shadow-elegant" />
                <div className="space-y-4 pt-10">
                  <img src={life2} alt="Ambassadors campus life" className="rounded-2xl aspect-square object-cover shadow-elegant" />
                  <img src={life3} alt="Ambassadors activities" className="rounded-2xl aspect-square object-cover shadow-elegant" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((p, i) => (
            <Reveal key={p.t} delay={i * 100}>
              <div className="group h-full bg-card border border-border rounded-2xl p-8 md:p-10 hover-lift">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-2xl">{p.t}</h2>
                </div>
                <p className="text-foreground/80 leading-relaxed">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BOARDING */}
      <section className="bg-primary text-primary-foreground py-24 relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[color:var(--gold)]/10 blur-3xl" />
        <div className="relative container mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <div className="flex items-center gap-3 mb-5 opacity-80">
              <Home className="h-5 w-5" />
              <span className="text-xs tracking-[0.3em] uppercase">Boarding</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              A second home, clean and conducive.
            </h2>
            <p className="mt-6 opacity-85 leading-relaxed">
              Separate hostels for male and female students, supervised by a full-time matron and
              house master. Charges are moderate; meals and welfare are taken seriously.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {[
                "Sporting activities 5:00–6:00pm on weekdays",
                "Exit only with permit from house master or mistress",
                "No cooking or naked light permitted in hostels",
                "Visiting day: second Saturday of every month, 10am–4pm",
              ].map((r) => (
                <li key={r} className="flex gap-3 pb-4 border-b border-primary-foreground/15">
                  <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2.5 shrink-0" />
                  <span className="opacity-90">{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* RULES */}
      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="flex items-center gap-3 text-primary mb-5">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-xs tracking-[0.3em] uppercase">Code of conduct</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl max-w-2xl">
            Discipline is the soil where excellence grows.
          </h2>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-2 gap-x-12 gap-y-5">
          {rules.map((r, i) => (
            <Reveal key={r} delay={i * 60}>
              <div className="flex gap-5 items-start py-4 border-b border-border">
                <span className="font-display text-2xl text-primary/40 leading-none">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-foreground/85 leading-relaxed">{r}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400}>
          <p className="mt-10 text-sm text-muted-foreground italic">
            The full school rules and regulations are provided in the student prospectus on admission.
          </p>
        </Reveal>
      </section>

      {/* PTA + OPEN DAY */}
      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="bg-card border border-border rounded-2xl p-8 md:p-10 h-full">
              <Users className="h-6 w-6 text-primary mb-5" />
              <h3 className="font-display text-2xl mb-3">Parent–Teacher Association</h3>
              <p className="text-foreground/80 leading-relaxed">
                Recognized nationwide by the Federal Ministry of Education, the PTA is a forum for
                parents to dialogue with teachers and the management. A parent chairman and a
                staff secretary lead the body, with elected representatives on the school's
                Governing Board. All parents are expected to attend.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="bg-card border border-border rounded-2xl p-8 md:p-10 h-full">
              <Music className="h-6 w-6 text-primary mb-5" />
              <h3 className="font-display text-2xl mb-3">Open Day</h3>
              <p className="text-foreground/80 leading-relaxed">
                Once a term, at mid-term, parents are invited to interact with teachers and the
                Principal on their children's academic and moral progress. The mid-term report
                sheet is given to parents in person — attendance is mandatory.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SCHOOL ANTHEM */}
      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">School Anthem</div>
            <h2 className="font-display text-4xl md:text-5xl mb-10">Up Ambassadors.</h2>
            <div className="text-left space-y-6 font-display text-lg md:text-xl leading-relaxed text-foreground/85 italic">
              <p>
                Ambassadors the noble school, Ambassadors the precious school,<br/>
                School founded upon the Solid Rock,<br/>
                Jesus Christ is our Corner Stone,<br/>
                We keep the torch of knowledge,<br/>
                Fueled by the power of Almighty God,<br/>
                Forward ever backward never in Jesus name,<br/>
                <span className="not-italic font-semibold text-primary">Up Ambassadors.</span>
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
