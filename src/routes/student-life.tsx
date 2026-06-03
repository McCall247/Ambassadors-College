import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { CTABanner } from "@/components/CTABanner";
import life1 from "@/assets/student-life-1.jpg";
import life2 from "@/assets/student-life-2.jpg";
import life3 from "@/assets/student-life-3.jpg";
import banner from "@/assets/ambassadors-banner.jpg";
import { Church, Trophy, Scissors, Plane, Home, Users, Music, ShieldCheck, Gavel, Store, NotebookPen } from "lucide-react";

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
  { icon: Church, t: "Spiritual life", d: "Ambassadors is a Christian school operating on the principles of love, faith, fairness, honesty and holiness. All students participate in the school's religious and spiritual activities; clubs or associations of other religious affiliations are not allowed within the school, while faith outside school is freely practiced." },
  { icon: Trophy, t: "Co-curricular", d: "Inter-house sports, speech and prize-giving, open days and excursions punctuate the session. Weekly clubs include the Press Club, School Choir, Drama Club, Young Jesus Soldiers' Club and the Literary & Debate Society." },
  { icon: Scissors, t: "Vocational training", d: "Students learn practical, lifelong crafts — sewing, hairdressing, barbing, bead-making and cake-making — and are encouraged to become proficient in their chosen vocation." },
  { icon: Plane, t: "International excursions", d: "Our summer excursion programme has taken students to the United Kingdom (Liverpool, London, Manchester), Italy, China and Benin Republic — broadening horizons through travel and cultural immersion." },
];

const rules = [
  "Arrive early — be at the assembly by 7:30 a.m.",
  "Be ready for inspection of nails, teeth, hair, uniform and shoes as required.",
  "Obey all lawful instructions from the Principal, Vice Principals and all staff.",
  "Cooperate with school officers — prefects and class captains.",
  "Boys keep low cuts with no special hairstyle; girls follow the school-approved hairstyle.",
  "English is the language of school; Yoruba may only be spoken during Yoruba lessons.",
  "Do not litter the compound — always use the waste bins provided.",
  "Keep classrooms, laboratories, library, dining hall and toilets tidy at all times.",
  "Wear neat, approved uniform. No slippers. Boys must tuck in shirts and wear ties properly.",
  "No cosmetics of any kind.",
  "No smoking, alcohol, hemp or hard drugs.",
  "Join one of the approved school clubs or societies.",
  "No secret society or cult membership — under any circumstance.",
  "Absence of more than two (2) weeks without notice may lead to forced withdrawal.",
  "Channel complaints through class captains, prefects, masters/mistresses and Vice Principals to the Principal.",
  "Rioting, hooliganism or organising the same is a serious offence.",
  "Damage to school property must be paid for — the whole class is liable if the offender is unknown.",
  "Stealing earns public discipline on assembly and restitution of the stolen item.",
  "Respond promptly to the school bell — move briskly to assembly or class.",
  "No cowboy jackets or any unauthorised dress.",
  "No trinkets. Female students may wear small earrings only — no bangles, rings or necklaces.",
  "Long break: 1:15–2:00 p.m. (Mon–Thu) and 10:15–10:45 a.m. (Fri). No outside purchases without permission.",
  "Fighting is a serious offence and may lead to suspension.",
  "Cheating in examinations and tests is strictly prohibited and may lead to repeating the class.",
  "Keep school-fee tickets/receipts safely and produce them on demand.",
  "Use only the approved toilets.",
  "Come to school with the recommended textbooks and stationery.",
  "Carry out all homework and assignments promptly.",
  "No eating in class during lessons — eating is for break time only.",
  "Attend all lessons and co-curricular activities punctually and regularly.",
  "No boyfriend/girlfriend, love letters, or immoral relationships in the school.",
  "Each student must have a decent school bag, a cutlass, a broom and a hoe — inspected on resumption day.",
  "Cell phones are prohibited on the premises; any seized phone is not returned.",
  "No chewing gum on the school premises.",
  "No rough play of any kind.",
];

const punishableOffences = [
  "Cheating in any examination, whether internal or external.",
  "Possession of offensive weapons.",
  "Belonging to a secret cult.",
  "Assaulting any member of staff or causing bodily harm to a student.",
  "Stealing — leading to public discipline on assembly.",
  "Immoral conduct or sexual relationships in the school.",
  "Harassment of the Principal, Vice Principal or staff (by student or parent).",
  "Possession of a cell phone during the school period.",
];

function StudentLife() {
  return (
    <>
      {/* HERO with 2x2 image grid */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6">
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
            <Reveal delay={150} className="lg:col-span-6">
              <div className="grid grid-cols-2 grid-rows-2 gap-4 md:gap-5">
                {[life1, banner, life2, life3].map((src, i) => (
                  <div key={i} className="img-zoom rounded-2xl overflow-hidden h-[180px] md:h-[240px] shadow-elegant">
                    <img src={src} alt={`Ambassadors student life ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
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
              house master. Charges are moderate; meals and welfare are taken seriously. Each boarder
              comes with a 2½ ft foam mattress, two pairs of pink bedsheets, toiletries, bathroom
              slippers, and a set of cutlery, plate, cup and food flask.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {[
                "Sporting activities 5:00–6:00pm on weekdays",
                "Exit only with permit from house master or mistress",
                "No cooking or naked light permitted in hostels",
                "House wear (boys): two pink check shirts, brown knickers & trousers",
                "House wear (girls): two pink check gowns",
                "Church wear (boys): white shirt, maroon trousers, maroon long tie",
                "Church wear (girls): white gown with wine beret",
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

      {/* NOTEBOOKS + VENTURES */}
      <section className="container mx-auto px-6 py-24 grid md:grid-cols-2 gap-6">
        <Reveal>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 h-full hover-lift">
            <NotebookPen className="h-6 w-6 text-primary mb-5" />
            <h3 className="font-display text-2xl mb-3">Notebooks & textbooks</h3>
            <p className="text-foreground/80 leading-relaxed">
              The school has its own customised notebooks — all students must buy theirs from
              school, including books used for tests. Textbook lists are issued by the Secretary;
              students without the necessary books and materials are sent home until they are
              purchased.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 h-full hover-lift">
            <Store className="h-6 w-6 text-primary mb-5" />
            <h3 className="font-display text-2xl mb-3">School ventures</h3>
            <p className="text-foreground/80 leading-relaxed">
              Our in-house venture stocks the materials students need — school uniform, customised
              notebooks, textbooks and cortina sandals — so families can complete preparation in
              one place, at school-approved standards.
            </p>
          </div>
        </Reveal>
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
            <Reveal key={r} delay={i * 40}>
              <div className="flex gap-5 items-start py-4 border-b border-border">
                <span className="font-display text-2xl text-primary/40 leading-none">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-foreground/85 leading-relaxed">{r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PUNISHMENT */}
      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-14">
          <Reveal>
            <div className="flex items-center gap-3 mb-5 opacity-80">
              <Gavel className="h-5 w-5" />
              <span className="text-xs tracking-[0.3em] uppercase">Punishment</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Standards held, with fairness.
            </h2>
            <p className="mt-6 opacity-85 leading-relaxed">
              Prefects may issue light punishments to latecomers and noisemakers — watering flowers,
              picking litter, cleaning classrooms, cutting grass. Serious offences, however, can lead
              to suspension or expulsion from the college.
            </p>
            <p className="mt-5 opacity-85 leading-relaxed">
              The school does not encourage students to receive visitors during lessons. All
              visitors are requested to report at the Principal's office at the first instance.
              The visiting day for boarders is the second Saturday of every month between
              10:00 a.m. and 4:00 p.m. — only parents/guardians recognized by the school may
              visit students during this period.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {punishableOffences.map((o) => (
                <li key={o} className="flex gap-3 pb-4 border-b border-primary-foreground/15">
                  <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] mt-2.5 shrink-0" />
                  <span className="opacity-90">{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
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

      {/* SCHOOL ANTHEM — full four verses */}
      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">School Anthem</div>
            <h2 className="font-display text-4xl md:text-5xl">Up Ambassadors.</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            `Ambassadors the noble school, Ambassadors the precious school,
School founded upon the Solid Rock,
Jesus Christ is our Corner Stone,
We keep the torch of knowledge,
Fueled by the power of Almighty God,
Forward ever backward never in Jesus name,
Up Ambassadors.`,
            `In diligence we press forward,
To get the knowledge that sets one free,
For knowledge that emancipates,
We are bound to succeed in life,
The crown of success we shall wear,
As good ambassadors to the whole world,
Forward ever backward never in Jesus name,
Up Ambassadors.`,
            `Ambassadors the noble school, Ambassadors the precious school,
May you continue to prosper,
And see your children flourishing,
Blessed be the virtue you stand for,
"Pursuit of excellence", our motto
Forward ever backward never in Jesus name,
Up Ambassadors.`,
            `Oh Lord God bless our noble school,
To excel in our goals in life,
Endures us with knowledge and wisdom,
The Trinity, guides our feet right,
We cherish virtue you stand for,
As good ambassadors to the whole world,
Forward ever backward never in Jesus name,
Up Ambassadors.`,
          ].map((verse, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="bg-card border border-border rounded-3xl p-8 md:p-10 h-full shadow-soft hover-lift">
                <div className="font-display text-3xl text-[color:var(--gold)] mb-4">
                  {["i", "ii", "iii", "iv"][i]}.
                </div>
                <p className="font-display text-lg leading-relaxed italic text-foreground/85 whitespace-pre-line">
                  {verse.replace(/Up Ambassadors\.$/, "")}
                  <span className="not-italic font-semibold text-primary">Up Ambassadors.</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
