import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import students from "@/assets/students.asset.json";

interface CTABannerProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
}

export function CTABanner({
  eyebrow = "Admissions open",
  title = (
    <>A new session is beginning. <em className="italic">Will yours?</em></>
  ),
  description = "We admit children of all races, ethnic groups and creed between the ages of 9 and 16. Entrance assessments are marked and released the same day.",
}: CTABannerProps) {
  return (
    <section className="container mx-auto px-6 py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-12 md:p-20 text-primary-foreground grain">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[color:var(--gold)]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[color:var(--gold)]/10 blur-3xl" />
          {/* Right-side image to remove dead space */}
          <div className="hidden md:block absolute inset-y-0 right-0 w-1/2 pointer-events-none">
            <img
              src={students.url}
              alt=""
              aria-hidden
              className="w-full h-full object-cover opacity-25 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--primary)] via-[color:var(--primary)]/70 to-transparent" />
          </div>
          <div className="relative max-w-2xl">
            <div className="text-[11px] tracking-[0.32em] uppercase text-[color:var(--gold)] mb-5">{eyebrow}</div>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
              {title}
            </h2>
            <p className="mt-8 text-lg opacity-90 max-w-xl">{description}</p>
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
  );
}
