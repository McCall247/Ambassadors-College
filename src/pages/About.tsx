import { Helmet } from "react-helmet-async";
const campus = { url: "/campus.jpg" };
const heritage = { url: "/heritage.jpg" };
const portrait1 = { url: "/portrait-1.jpg" };
const dr_orioke = { url: "/pst.dr.orioke.jpg" }; // Explicit new image variable
const portrait3 = { url: "/portrait-3.jpg" };
const mrs_orioke = { url: "/portrait-2.jpg" }; // Keeps portrait-2 dedicated to Mrs. Dunni Orioke
import { Reveal } from "@/components/Reveal";
import { CTABanner } from "@/components/CTABanner";
import { Quote } from "lucide-react";

// Explicit sequential mapping matching the proprietors array order
const portraits = [
  portrait1.url,  // 1. Pastor (Prof.) Akin Agboola
  dr_orioke.url,  // 2. Pastor (Dr.) Odun Orioke
  portrait3.url,  // 3. Rev. (Prof.) E.R.I. Afolabi
  portrait1.url,  // 4. Mrs. I. O. Agboola
  mrs_orioke.url, // 5. Pastor (Mrs.) Dunni Orioke
  portrait3.url   // 6. Prof. (Mrs.) M. O. Afolabi
];

const proprietors = [
  "Pastor (Prof.) Akin Agboola",
  "Pastor (Dr.) Odun Orioke",
  "Rev. (Prof.) E.R.I. Afolabi",
  "Mrs. I. O. Agboola",
  "Pastor (Mrs.) Dunni Orioke",
  "Prof. (Mrs.) M. O. Afolabi",
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About — Ambassadors College</title>
        <meta name="description" content="Our history, vision, mission and the philosophy that has guided Ambassadors College since 1993." />
        <meta property="og:title" content="About Ambassadors College" />
        <meta property="og:image" content={campus.url} />
      </Helmet>

      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 to-background" />
        <div className="relative container mx-auto px-6">
          <Reveal>
            <div className="max-w-3xl">
              <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">About the college</div>
              <h1 className="font-display text-5xl md:text-7xl leading-[1]">
                A school built on faith, discipline and a desire to excel.
              </h1>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-20">
        <Reveal>
          <img src={campus.url} alt="Ambassadors College campus" className="w-full rounded-2xl shadow-elegant" />
        </Reveal>
      </section>

      <section className="container mx-auto px-6 pb-24 grid md:grid-cols-3 gap-12">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl text-primary">Our history</h2>
        </Reveal>
        <Reveal delay={100} className="md:col-span-2">
          <div className="space-y-5 text-foreground/85 leading-relaxed">
            <p>
              The Ambassadors College Ife (ACI) is a private institution established on October 4, 1993
              by three couples who are educationists, well-meaning professionals and Christian leaders.
              They were burdened with the prevailing decadence in Nigeria's educational system and set out
              to salvage it by sharing their knowledge, training and experience.
            </p>
            <p>
              ACI is a co-educational secondary institution with boarding facilities and day options for
              students. The college, approved by the government, was established to develop students
              academically, morally and to make them socially adaptable. The management strives to
              inculcate excellence in every sphere of life.
            </p>
            <p>
              The college places premium on academic excellence in both tiers of certificate examinations
              specified in the National Policy on Education — the JSCE and the SSCE.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            { t: "Vision", d: "To provide qualitative, moral and academic education of a world-class standard at a cost affordable to people of lower and middle socio-economic class — and to raise students who will love and serve the Nation and God." },
            { t: "Mission", d: "To produce highly motivated, morally upright and high-performing students who provide effective leadership at national and international levels in science, technology, commerce, politics, education, religion and culture." },
            { t: "Philosophy", d: "Every child — slow, average or fast learner — can be trained to become of utmost usefulness to themselves and to their society." },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 120}>
              <div className="h-full bg-card border border-border rounded-2xl p-8 hover-lift">
                <div className="text-xs tracking-[0.3em] uppercase text-primary mb-3">{b.t}</div>
                <p className="text-foreground/85 leading-relaxed">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="relative max-w-4xl mx-auto text-center">
            <Quote className="h-12 w-12 text-primary/20 mx-auto mb-6" />
            <p className="font-display text-3xl md:text-5xl leading-tight italic">
              "Pursuit of Excellence."
            </p>
            <p className="mt-6 text-sm tracking-[0.3em] uppercase text-muted-foreground">— Our motto</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-primary text-primary-foreground py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl">Our proprietors</h2>
            <p className="mt-4 opacity-80">The six founding educationists who established the school in 1993.</p>
          </Reveal>
          <Reveal delay={120} className="md:col-span-2">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {proprietors.map((p, i) => (
                <div key={p} className="group lift-on-hover">
                  <div className="img-zoom relative aspect-[4/5] rounded-2xl overflow-hidden bg-primary-foreground/10 border border-primary-foreground/15">
                    <img
                      src={portraits[i]}
                      alt={`${p} — founding proprietor portrait`}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="text-[10px] tracking-[0.3em] uppercase text-[color:var(--gold)] mb-1">Founder</div>
                      <div className="font-display text-base leading-snug text-primary-foreground">{p}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs opacity-60 italic">Portrait placeholders — replace with official photography when available.</p>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="eyebrow mb-5">Leadership</div>
          <h2 className="font-display text-4xl md:text-5xl max-w-2xl">The people who carry the torch.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl">Educators with the experience and conviction to model the pursuit of excellence — every day, in every corridor.</p>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { name: "Mr. S. O. Omoyeni", role: "Principal", img: portrait1.url },
            { name: "Mr. Abdoubou B.O.", role: "Vice Principal", img: portrait3.url },
          ].map((l, i) => (
            <Reveal key={l.name} delay={i * 100}>
              <div className="group bg-card border border-border rounded-2xl overflow-hidden hover-lift h-full">
                <div className="img-zoom aspect-[4/5] bg-secondary/40">
                  <img src={l.img} alt={`${l.name} — ${l.role} portrait placeholder`} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="text-[10px] tracking-[0.3em] uppercase text-primary mb-2">{l.role}</div>
                  <div className="font-display text-xl">{l.name}</div>
                  <div className="mt-4 h-px w-10 bg-[color:var(--gold)]" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400}>
          <p className="mt-8 text-xs text-muted-foreground italic">Portrait placeholders — replace with official photography when available.</p>
        </Reveal>
      </section>

      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7">
            <div className="max-w-2xl">
              <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">Character of the school</div>
              <h2 className="font-display text-4xl md:text-5xl leading-tight">
                Quality education for the everyday Nigerian family.
              </h2>
              <div className="mt-8 space-y-5 text-foreground/85 leading-relaxed">
                <p>
                  Ambassadors College strives to make quality education available to the masses — not
                  just to the few privileged. Our fees are fixed with this in mind.
                </p>
                <p>
                  As a Christian, co-educational school, we operate on the principles of love, faith,
                  fairness, honesty and holiness. Christian virtues and disciplines are woven through
                  every part of school life, while we respect that faith outside school is freely
                  practiced.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5">
            <div className="relative">
              <div className="img-zoom rounded-3xl overflow-hidden aspect-[4/5] shadow-elegant">
                <img src={heritage.url} alt="Ambassadors College community" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden md:block bg-[color:var(--gold)] text-primary rounded-2xl px-6 py-4 max-w-[220px] shadow-elegant">
                <div className="font-display text-2xl leading-tight">For every child.</div>
                <div className="text-[10px] tracking-[0.25em] uppercase mt-1 opacity-80">Slow · Average · Fast</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
