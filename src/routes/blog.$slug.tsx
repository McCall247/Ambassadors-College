import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { CTABanner } from "@/components/CTABanner";
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Facebook, Linkedin } from "lucide-react";
import students from "@/assets/students.jpg";
import campus from "@/assets/campus.jpg";
import building from "@/assets/building.jpg";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  author: string;
  authorRole: string;
  image: string;
  body: string[];
};

const posts: Post[] = [
  {
    slug: "inter-house-sports-2026",
    title: "Inter-House Sports lights up the new term",
    excerpt: "Four houses, hundreds of athletes, and a campus alive with cheers — our annual sports festival proved once again why community matters.",
    date: "March 14, 2026",
    readTime: "5 min read",
    tag: "Student Life",
    author: "Mrs. A. Adewale",
    authorRole: "Sports Mistress",
    image: students,
    body: [
      "The cool harmattan morning could not dim the energy on the field. From the first whistle of the 100m heats to the closing relay, our four houses — Red, Blue, Green and Yellow — turned the campus into a vibrant arena of skill, sweat and joy.",
      "Inter-House Sports is more than competition. It is one of the clearest expressions of community life at Ambassadors. Senior students mentor juniors through warm-ups; parents and old students return to cheer; and class teachers double as coaches, reminding everyone that excellence is a habit, not an event.",
      "This year we expanded the programme to include relay-style team challenges that rewarded collaboration over raw speed. The result was a day defined less by individual stars and more by the quiet leadership of house captains who carried their teams from morning to dusk.",
      "Our Principal, Mr. S. O. Omoyewi, in his closing remarks, thanked parents for attending and reminded the students that the same discipline that wins a race wins a future. The torch of excellence — as our anthem says — was certainly carried high.",
    ],
  },
  {
    slug: "speech-and-prize-giving",
    title: "Speech & Prize-Giving honours our top scholars",
    excerpt: "A celebration of academic distinction and character, with awards across all subject areas and year groups.",
    date: "February 02, 2026",
    readTime: "4 min read",
    tag: "Academics",
    author: "Vice Principal (Academics)",
    authorRole: "Academic Office",
    image: campus,
    body: [
      "Speech and Prize-Giving Day is the academic high point of our calendar — the moment when months of quiet study are publicly honoured. This year, awards crossed every subject area and every year group, from JSS1 newcomers to outgoing SSS3 scholars.",
      "Our guest of honour reminded the audience that prizes are signposts, not destinations. The greater work begins when the applause fades and the books reopen the next morning.",
      "Beyond academics, character awards were given for honesty, leadership and service. These are the values our Code of Conduct upholds, and they remain the truest measure of an Ambassador.",
    ],
  },
  {
    slug: "assessment-day-guide",
    title: "Admissions: what to expect on assessment day",
    excerpt: "A walk-through of our same-day entrance examination — what to bring, how it's marked, and what comes next.",
    date: "January 18, 2026",
    readTime: "6 min read",
    tag: "Admissions",
    author: "Admissions Office",
    authorRole: "Bursar's Office",
    image: building,
    body: [
      "Candidates write a single, supervised written assessment in English, Mathematics and general aptitude. Scripts are marked immediately, and results are released the same day — a clear answer for every family who walks in.",
      "On the day, candidates should arrive by 8:30 a.m. with two HB pencils, a clean eraser, a blue or black pen, and a bottle of water. Parents are welcome to wait in the reception lounge.",
      "Successful candidates proceed to registration with the Bursar. Fees are payable to the school's bank account; customised tellers are available on site to make the process simple.",
    ],
  },
  {
    slug: "customised-notebook-programme",
    title: "Inside our customised notebook programme",
    excerpt: "Why every student writes in the same books — and how it shapes a shared standard of presentation across the school.",
    date: "December 09, 2025",
    readTime: "3 min read",
    tag: "Inside the school",
    author: "Mr. T. Olarewaju",
    authorRole: "Academic Coordinator",
    image: campus,
    body: [
      "Every Ambassador writes in the same customised notebooks — branded with the school crest and ruled to a consistent margin. This small detail produces a surprisingly big effect: a shared standard of presentation across the entire school.",
      "Notebooks are sold through the school venture, alongside textbooks, uniforms and cortina sandals. Families can therefore prepare for resumption in one place, with confidence that every item meets our standard.",
    ],
  },
  {
    slug: "open-day-reflections",
    title: "PTA reflections from the last open day",
    excerpt: "Parents and teachers met to discuss progress, raise concerns and shape the term ahead. Highlights from the conversation.",
    date: "November 22, 2025",
    readTime: "4 min read",
    tag: "Community",
    author: "PTA Secretariat",
    authorRole: "Parent-Teacher Association",
    image: building,
    body: [
      "The mid-term Open Day is one of the most honest conversations on our calendar. Parents collect mid-term reports in person, sit with form teachers, and walk through every grade with a teacher who knows the child by name.",
      "This term's conversations centred on reading habits at home, screen time and the importance of regular sleep — small disciplines that quietly shape academic results.",
      "The PTA, recognized nationwide by the Federal Ministry of Education, continues to be a serious partner in the life of the school. Every parent is encouraged to attend.",
    ],
  },
  {
    slug: "cms-template",
    title: "Blog CMS template: headline, excerpt and article layout",
    excerpt: "A reusable editorial template showing how future CMS-backed posts can look, with placeholder copy ready to replace.",
    date: "October 04, 2025",
    readTime: "5 min read",
    tag: "Template",
    author: "Editorial Desk",
    authorRole: "Ambassadors College",
    image: students,
    body: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere, lacus vitae finibus laoreet, magna lorem faucibus nibh, vitae dignissim justo lorem non arcu. This opening paragraph is designed to show the featured drop-cap article style.",
      "Curabitur sed sem at sapien volutpat tincidunt. Suspendisse potenti. Donec euismod, neque in cursus efficitur, lorem mi gravida lorem, vitae feugiat ipsum tortor non urna. Replace this copy with announcements, school stories, interviews or event recaps.",
      "Aliquam erat volutpat. Praesent vitae lectus sed erat ullamcorper faucibus. Morbi id turpis eget mi dignissim convallis. The template supports a clear title, category, author, reading time, cover image, article body and related posts section.",
      "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Integer non luctus risus. Add quotes, images or structured sections later when a full CMS is connected.",
    ],
  },
];

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    return {
      meta: p
        ? [
            { title: `${p.title} — Ambassadors College` },
            { name: "description", content: p.excerpt },
            { property: "og:title", content: p.title },
            { property: "og:description", content: p.excerpt },
            { property: "og:image", content: p.image },
            { property: "og:type", content: "article" },
          ]
        : [{ title: "Article — Ambassadors College" }],
    };
  },
  notFoundComponent: () => (
    <div className="container mx-auto px-6 pt-40 pb-24">
      <h1 className="font-display text-4xl">Article not found</h1>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-primary story-link">
        <ArrowLeft className="h-4 w-4" /> Back to the journal
      </Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="container mx-auto px-6 pt-40 pb-24">
      <h1 className="font-display text-4xl">Something went wrong.</h1>
      <button onClick={reset} className="mt-6 px-5 py-2 rounded-full bg-primary text-primary-foreground">
        Try again
      </button>
    </div>
  ),
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <article>
        <header className="pt-36 pb-12 bg-secondary/40">
          <div className="container mx-auto px-6 max-w-4xl">
            <Reveal>
              <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="h-4 w-4" /> Back to the journal
              </Link>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <span className="text-primary font-medium">{post.tag}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {post.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readTime}</span>
              </div>
              <h1 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">{post.title}</h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-3xl leading-relaxed">{post.excerpt}</p>
              <div className="mt-10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display">
                  {post.author.split(" ").map((n: string) => n[0]).slice(-2).join("")}
                </div>
                <div>
                  <div className="font-medium">{post.author}</div>
                  <div className="text-xs text-muted-foreground tracking-[0.15em] uppercase">{post.authorRole}</div>
                </div>
              </div>
            </Reveal>
          </div>
        </header>

        {/* COVER */}
        <div className="container mx-auto px-6 -mt-2">
          <Reveal>
            <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-elegant aspect-[16/9]">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </Reveal>
        </div>

        {/* BODY */}
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-3xl mx-auto grid lg:grid-cols-[1fr_auto] gap-12 items-start">
            <Reveal>
              <div className="prose-editorial space-y-7 text-lg leading-[1.85] text-foreground/85">
                {post.body.map((para: string, i: number) => (
                  <p key={i} className={i === 0 ? "first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9]" : ""}>
                    {para}
                  </p>
                ))}
                <hr className="my-12 border-border" />
                <p className="text-muted-foreground italic">
                  Have a story to share? Write to us — we love to feature voices from across the
                  Ambassadors community.
                </p>
              </div>
            </Reveal>

            {/* SHARE rail */}
            <Reveal delay={150}>
              <aside className="lg:sticky lg:top-32 flex lg:flex-col gap-3 items-center">
                <span className="hidden lg:flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  <Share2 className="h-3.5 w-3.5" /> Share
                </span>
                {[Twitter, Facebook, Linkedin].map((Icon, i) => (
                  <button key={i} className="w-11 h-11 rounded-full border border-border text-foreground/60 hover:text-primary hover:border-primary hover-lift flex items-center justify-center transition-colors">
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </aside>
            </Reveal>
          </div>
        </div>
      </article>

      {/* RELATED */}
      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
              <h2 className="font-display text-3xl md:text-4xl">Keep reading.</h2>
              <Link to="/blog" className="story-link text-primary font-medium">View all articles</Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group block bg-card border border-border rounded-2xl overflow-hidden hover-lift h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-muted-foreground">
                      <span className="text-primary font-medium">{p.tag}</span>
                      <span>{p.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl leading-tight">{p.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
