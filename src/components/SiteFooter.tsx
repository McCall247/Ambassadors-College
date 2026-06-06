import { Link } from "react-router-dom";
const logo = { url: "/logo.png" };

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="container mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3 group transition-transform duration-500 hover:scale-[1.02]">
            <span className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-white shadow-sm p-1.5">
              <img src={logo.url} alt="" className="h-full w-full object-contain" />
            </span>
            <div>
              <div className="font-display text-xl">Ambassadors College</div>
              <div className="text-xs tracking-[0.2em] uppercase opacity-70">Pursuit of Excellence</div>
            </div>
          </div>
          <p className="text-sm opacity-80 max-w-md leading-relaxed">
            A co-educational Christian secondary institution in Ile-Ife, nurturing students academically,
            morally and spiritually since 1993.
          </p>
        </div>
        <div>
          <h4 className="font-display text-base mb-4">Explore</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/about" className="hover:opacity-100 hover:underline">About</Link></li>
            <li><Link to="/academics" className="hover:opacity-100 hover:underline">Academics</Link></li>
            <li><Link to="/student-life" className="hover:opacity-100 hover:underline">Student Life</Link></li>
            <li><Link to="/admissions" className="hover:opacity-100 hover:underline">Admissions</Link></li>
            <li><Link to="/blog" className="hover:opacity-100 hover:underline">Blog</Link></li>
            <li><Link to="/contact" className="hover:opacity-100 hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-base mb-4">Visit</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Ile-Ife, Osun State</li>
            <li>Nigeria</li>
            <li>info@ambassadorsschoolsife.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container mx-auto px-6 py-5 text-xs flex flex-col md:flex-row justify-between gap-2 opacity-70">
          <span>© {new Date().getFullYear()} Ambassadors College. All rights reserved.</span>
          <span>Founded October 4, 1993</span>
        </div>
      </div>
    </footer>
  );
}
