import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Reveal } from "@/components/Reveal";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formspree.io/f/xnjyjwwr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        toast.success("Thank you — we'll be in touch shortly.");
        formElement.reset();
      } else {
        toast.error("Oops! Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Network error. Please check your connection.");
      console.error("Formspree submission error:", error);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact — Ambassadors College</title>
        <meta name="description" content="Visit, call or write to Ambassadors College, Ile-Ife. Admissions enquiries welcome." />
      </Helmet>

      <section className="pt-40 pb-16">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-5">Contact</div>
            <h1 className="font-display text-5xl md:text-7xl max-w-3xl leading-[1]">
              We'd love to hear from you.
            </h1>
            <p className="mt-6 max-w-xl text-muted-foreground text-lg">
              For admissions, partnerships or general enquiries — reach out and a member of our team
              will respond within one working day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-24 grid lg:grid-cols-5 gap-10">
        <Reveal className="lg:col-span-2">
          <div className="space-y-8">
            {[
              { icon: MapPin, t: "Visit", d: "Ambassadors College, Ile-Ife, Osun State, Nigeria" },
              { icon: Phone, t: "Call", d: "+234 (0) 803 000 0000" },
              { icon: Mail, t: "Email", d: "ambassadorsschoolsife.com" },
              { icon: Clock, t: "Office hours", d: "Mon – Fri · 7:30am – 4:00pm" },
            ].map((c) => (
              <div key={c.t} className="flex gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs tracking-[0.25em] uppercase text-muted-foreground">{c.t}</div>
                  <div className="font-display text-lg mt-1">{c.d}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-3">
          <form onSubmit={onSubmit} className="bg-card border border-border rounded-2xl p-8 md:p-10 space-y-5 shadow-soft">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            {/* Using _subject tell Formspree to map this value to your Gmail subject line */}
            <Field label="Subject" name="_subject" />
            <div>
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Message</label>
              <textarea name="message" rows={5} required className="mt-2 w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition" />
            </div>
            <button disabled={sending} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover-lift disabled:opacity-60">
              {sending ? "Sending..." : <>Send message <Send className="h-4 w-4" /></>}
            </button>
          </form>
        </Reveal>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">{label}</label>
      <input name={name} type={type} required={required} className="mt-2 w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition" />
    </div>
  );
}
