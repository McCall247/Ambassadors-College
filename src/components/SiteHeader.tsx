import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/student-life", label: "Student Life" },
  { to: "/admissions", label: "Admissions" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolledRaw, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  // On non-home pages, always render the solid/blurred header so menu text is legible.
  const scrolled = scrolledRaw || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/70 border-b border-border/60 py-3"
          : "bg-transparent py-5"
      }`}
      style={scrolled ? { backdropFilter: "blur(11px)", WebkitBackdropFilter: "blur(11px)" } : undefined}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logo.url} alt="Ambassadors College crest" className="h-11 w-11 object-contain transition-transform duration-500 group-hover:rotate-[8deg]" />
          <div className="leading-tight">
            <div className={`font-display text-lg font-semibold transition-colors ${scrolled ? "text-primary" : "text-white"}`}>
              Ambassadors College
            </div>
            <div className={`text-[10px] tracking-[0.25em] uppercase transition-colors ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>
              Pursuit of Excellence
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`story-link text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-white hover:text-primary"
              }`}
              activeProps={{ className: scrolled ? "text-primary" : "text-[color:var(--gold)]" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/admissions"
            className={`inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium hover-lift transition-colors ${
              scrolled
                ? "bg-primary text-primary-foreground"
                : "bg-white text-primary hover:bg-[color:var(--gold)]"
            }`}
          >
            Apply
          </Link>
        </nav>

        <button
          className={`lg:hidden ${scrolled ? "text-primary" : "text-white"}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="text-foreground/80 hover:text-primary py-1">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
