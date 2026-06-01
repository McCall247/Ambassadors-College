import { createFileRoute } from "@tanstack/react-router";
import campus from "@/assets/campus.asset.json";
import portrait1 from "@/assets/portrait-1.asset.json";
import portrait2 from "@/assets/portrait-2.asset.json";
import portrait3 from "@/assets/portrait-3.asset.json";
import { Reveal } from "@/components/Reveal";
import { Quote } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ambassadors College" },
      { name: "description", content: "Our history, vision, mission and the philosophy that has guided Ambassadors College since 1993." },
      { property: "og:title", content: "About Ambassadors College" },
      { property: "og:description", content: "History, vision and mission of Ambassadors College, Ile-Ife." },
      { property: "og:image", content: campus.url },
    ],
  }),
  component: About,
});

const portraits = [portrait1.url, portrait2.url, portrait3.url];


const proprietors = [
  "Pastor (Prof.) Akin Agboola",
  "Pastor (Dr.) Odun Orioke",
  "Rev. (Prof.) E.R.I. Afolabi",
  "Mrs. I. O. Agboola",
  "Pastor (Mrs.) Dunni Orioke",
  "Prof. (Mrs.) M. O. Afolabi",
];

function About() {
  return (
    <>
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
              The Ambassadors College Life (ACL) is a private institution established on October 4, 1993
              by three couples who are educationists, well-meaning professionals and Christian leaders.
              They were burdened with the prevailing decadence in Nigeria's educational system and set out
              to salvage it by sharing their knowledge, training and experience.
            </p>
            <p>
              ACL is a co-educational secondary institution with boarding facilities and day options for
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
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {proprietors.map((p) => (
                <li key={p} className="border-b border-primary-foreground/15 pb-3 font-display text-lg">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 py-24">
        <Reveal>
          <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">Leadership</div>
          <h2 className="font-display text-4xl md:text-5xl max-w-2xl">The people who carry the torch.</h2>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { name: "Mr. S. O. Omoyewi", role: "Principal" },
            { name: "Mr. Fernando A.A.", role: "Vice Principal" },
            { name: "Mr. Abdoubou B.O.", role: "Vice Principal" },
          ].map((l, i) => (
            <Reveal key={l.name} delay={i * 100}>
              <div className="bg-card border border-border rounded-2xl p-8 hover-lift h-full">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-[color:var(--gold)] flex items-center justify-center text-primary-foreground font-display text-xl mb-5">
                  {l.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div className="font-display text-xl">{l.name}</div>
                <div className="text-sm text-muted-foreground tracking-wide mt-1">{l.role}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="max-w-3xl">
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
        </div>
      </section>
    </>
  );
}
