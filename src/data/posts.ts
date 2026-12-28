export type Post = {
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

export const posts: Post[] = [
  {
    slug: "inter-house-sports-2026",
    title: "Inter-House Sports lights up the new term",
    excerpt: "Four houses, hundreds of athletes, and a campus alive with cheers — our annual sports festival proved once again why community matters.",
    date: "March 14, 2026",
    readTime: "5 min read",
    tag: "Student Life",
    author: "Mrs. A. Adewale",
    authorRole: "Sports Mistress",
    image: "/interhouse.jpeg",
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
    image: "/prize.jpeg",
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
    image: "/assessment1.jpeg",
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
    image: "/sch.png",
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
    image: "/acibuilding.png",
    body: [
      "The mid-term Open Day is one of the most honest conversations on our calendar. Parents collect mid-term reports in person, sit with form teachers, and walk through every grade with a teacher who knows the child by name.",
      "This term's conversations centred on reading habits at home, screen time and the importance of regular sleep — small disciplines that quietly shape academic results.",
      "The PTA, recognized nationwide by the Federal Ministry of Education, continues to be a serious partner in the life of the school. Every parent is encouraged to attend.",
    ],
  },
  {
    slug: "OAU-50th-convocation-best-graduating-student",
    title: "aci alumna",
    excerpt: "Ezekiel Dorcas Oluwayanmi graduated from Ambassadors College, Ile-Ife in year 2021. She graduated as the overall best graduating OAU student with highest CGPA of 4.96/5.0",
    date: "December 10, 2026",
    readTime: "4 min read",
    tag: "Community",
    author: "OAU website",
    authorRole: "ACI School management",
    image: "/beststudent.jpg",
    body: [
      "We celebrate Ezekiel Dorcas Oluwayanmi, a proud alumna of Ambassadors College, Ile-Ife, who has emerged as the Overall Best Graduating Student at Obafemi Awolowo University’s (OAU) 50th Convocation Ceremony.",
      "Graduating from the Department of Foreign Languages (German), Faculty of Arts, Dorcas achieved an extraordinary 4.96/5.00 CGPA, also clinching Best Graduating Student honors at both the departmental and faculty levels—a rare and historic milestone for the Faculty of Arts.",
      "Your dedication, resilience, and pursuit of excellence truly embody the spirit of Great Ife and continue to inspire students, teachers, and the entire Ambassadors College, Ile-Ife family.",
  ],
  },
];
