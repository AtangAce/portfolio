export type Row = [string, string | [string, string][]];
export interface Images { portrait: string; certificates: Record<string, string>; rebuilds: Record<string, string>; football: Record<string, string>; footballVideo: string; gamingVideos: string[]; books: Record<string, string>; anime: Record<string, string>; }
export interface Step { t: string; h: string; p: string; proof: string }
export interface Selected { big: string; h: string; who: string; tags: string[] }
export interface Role { role: string; org: string; where: string; when: string; pts: string[] }
export interface Cert { key: string; title: string; by: string; date: string; ids: [string, string][]; verify: string }
export interface CaseStudy { id: string; tab: string; title: string; sub: string; tags: string[]; kpis: [string, string][]; rows: Row[]; assessment: string }
export interface Rebuild { key: string; name: string; url: string; href: string; tags: string[]; goal: string; problem: string; expect: string; challenge: string; quote: string; by: string }
export interface Anime { t: string; by: string; p: string; take: string }
export type Quote = [string, string];

// ---------------------------------------------------------------
// IMAGE PROVISIONS. Paste a URL or a path (e.g. "/images/me.jpg")
// into any field below and the placeholder is replaced by the image.
// Empty string = placeholder shown.
// ---------------------------------------------------------------
export const IMAGES: Images = {
  portrait: "",
  certificates: { scrum: "", pmp: "", productManager: "" },
  rebuilds: { housekeeping: "", waitAWhile: "", georgeHalls: "", oneTech: "" },
  football: { team: "", dribble: "", seai: "", duel: "", training: "", trophy: "", banners: "" },
  footballVideo: "",
  gamingVideos: ["", ""],
  books: {},   // keyed by book title, e.g. { "Shoe Dog": "/images/shoe-dog.jpg" }
  anime: {},   // keyed by title, e.g. { "One Piece": "/images/one-piece.jpg" }
};

export const LINKS: { calendly: string; linkedin: string; email: string; resume: string; chess: string } = {
  calendly: "https://calendly.com/atangagwomace/new-meeting",
  linkedin: "https://www.linkedin.com/in/atang-agwom-ace/",
  email: "atangagwomace@gmail.com",
  resume: "", // paste the URL of your resume PDF here
  chess: "",
};

export const HERO: { name: string; role: string; stats: [string, string][]; chips: string[] } = {
  name: "Atang Agwom",
  role: "Customer Success Manager",
  stats: [
    ["$240k", "ARR owned across 80+ accounts"],
    ["5% → 3%", "annual churn"],
    ["100%", "retention over 8 months (40+ accounts)"],
  ],
  chips: [
    "11 of 15 at-risk accounts saved",
    "90+ accounts at 95%+ satisfaction",
    "$5k expansion revenue",
    "20+ rebuilds, 95% on time",
  ],
};

export const ABOUT: string[] = [
  "I'm Atang Agwom, a Customer Success Manager who treats customer success as more than ARR, NRR, renewals, and expansion; though those outcomes matter, and I deliver them. To me, it's the bond that ties a customer to a brand through every interaction, check-in, and unscripted moment along the way.",
  "I lead with empathy and back it with strategic, critical thinking. Every conversation is a lever toward a larger goal; every relationship I build is meant to earn loyalty, not just satisfaction; every customer I retain should be willing to vouch for the product. My approach starts with understanding the emotion behind a decision, then applying structure and follow-through to turn that understanding into trust people can rely on.",
  "I help customers build a coherent experience across the full lifecycle, from post-sale onboarding through renewal and expansion, and translate that experience into recurring revenue for the business. The result is a relationship where customers get real value and stakeholders get the return they're looking for.",
];
export const ABOUT_FACTS: [string, string][] = [
  ["3+ years", "SaaS and managed WordPress hosting"],
  ["80 to 90+", "commercial accounts owned"],
  ["WAT, Nigeria", "UK/EU and US East overlap"],
  ["50+ nationalities", "worked and lived alongside them in Cyprus, 2013 to 2017"],
];

export const PLAYBOOK: Step[] = [
  { t: "Detect", h: "Customer health and risk detection", p: "I watch for the signals before they show up as churn: drop-off in engagement, quiet accounts, support tickets that hint at frustration. Catching it early is what makes an account recoverable instead of lost.", proof: "15 at-risk accounts flagged early, 11 saved" },
  { t: "Adopt", h: "Adoption and value realization", p: "Customers who reach value fast stick around without being talked into it. At MyLangCoach, I built the onboarding milestones and touchpoints that got there.", proof: "+25% active user engagement" },
  { t: "Renew", h: "Renewals, retention and expansion", p: "Renewal is earned from day one, not negotiated in the final thirty days. I work with Sales and Product to turn satisfied customers into renewals, and renewals into expansion.", proof: "95% gross retention across 80+ monthly renewals" },
  { t: "Align", h: "Stakeholder management", p: "I build relationships across the account, not just with one point of contact. At Fadama Farmers Microfinance Bank, that approach managed 250+ accounts.", proof: "+10% client referrals" },
  { t: "Listen", h: "Voice of the customer and feedback loops", p: "I turn customer feedback into action the product and business can use, and close the loop. At WebCentral: 40+ accounts at 95%+ satisfaction, 100% retention over 8 months, and rebuild projects from 6 of 10 accounts.", proof: "$5k expansion revenue" },
];

export const SELECTED: Selected[] = [
  { big: "$20K MRR", h: "Renewing 80+ monthly maintenance contracts at 95% gross retention", who: "Seahawkmedia · Customer Success Manager · Oct 2024 to Oct 2026", tags: ["$240k ARR", "Churn 3% (prior year 5%)", "90%+ satisfaction"] },
  { big: "$10K+ MRR", h: "Keeping 90+ monthly maintenance renewals above $10,000 MRR at 95%+ satisfaction", who: "Inmotion (Whitelabel) · Commercial Customer Success Manager · Mar 2026 to Oct 2026", tags: ["95%+ satisfaction", "90+ accounts", "$10,000+ MRR"] },
];

export const EXPERIENCE: Role[] = [
  { role: "Customer Success Manager", org: "Seahawkmedia", where: "Remote", when: "Oct 2024 – Oct 2026", pts: [
    "Owned a portfolio of 80+ commercial accounts, onboarding, renewals, and expansion worth $20,000 MRR ($240k ARR) while maintaining 90% CSAT across 100+ resolved client requests.",
    "Conducted monthly account reviews with customers and internal stakeholders, flagged 15 at-risk accounts early, and aligned success milestones; 11 accounts were saved, protecting $1,600 MRR within 12 months.",
    "Reduced churn to 3% on 80+ accounts over 12 months (prior year: 5%), retaining $240k ARR through 80+ monthly maintenance renewals.",
    "Integrated a Claude API co-pilot into daily operations that reviewed 20+ emails daily and turned resolved Slack threads into documented notifications, cutting daily task time from 1hr+ to 20 minutes." ] },
  { role: "Commercial Customer Success Manager", org: "Inmotion (Whitelabel)", where: "Remote", when: "Mar 2026 – Oct 2026", pts: [
    "Managed a portfolio of 90+ commercial accounts, onboarding, renewals, and expansion while maintaining 95%+ satisfaction across 90+ resolved client requests.",
    "Conducted monthly account reviews with customers and internal stakeholders using WP Remote, Patchstack, and Oh Dear, flagged 25 at-risk accounts, and updated premium plugins on 25 accounts, enabling 90+ monthly maintenance renewals generating over $10,000 MRR.",
    "Served as the primary contact for 90+ accounts and escalated issues to Product and technical teams, leading to alternative plugin adoption.",
    "Maintained an inventory of 90+ website databases with the technical team (cPanel, WP Maintain), cutting PHP, theme, and plugin update intervals from 2 weeks to 1 week." ] },
  { role: "Customer Success Manager", org: "WebCentral Australia (Whitelabel)", where: "Remote", when: "May 2025 – Mar 2026", pts: [
    "Delivered 20+ WordPress web development and rebuild projects for 14 clients, 95% completed on time and on scope, with an average delivery time of 3 weeks against 4 weeks planned.",
    "Managed a portfolio of 40+ client accounts, driving onboarding, renewal, and expansion while maintaining 95%+ satisfaction and 100% retention over 8 months.",
    "Negotiated renewals and expansion of outdated websites, generating $5k in expansion revenue and rebuild projects from 6 out of 10 accounts." ] },
  { role: "Technical Support Specialist", org: "Pressable (Automattic) (Whitelabel)", where: "Remote", when: "Oct 2024 – May 2025", pts: [
    "Resolved 10+ technical cases end-to-end daily in a high-volume SaaS environment, reducing average resolution time by 25% and directly improving customer health scores while maintaining a 95% CSAT score.",
    "Migrated 400+ enterprise websites with 5-10 minutes of downtime, safeguarding revenue continuity and reinforcing trust with high-value accounts at scale.",
    "Provisioned SSL certificates and enforced security compliance across 400+ websites, ensuring 100% compliance before live website rollout." ] },
  { role: "Growth Product Manager", org: "MyLangCoach", where: "Nigeria (Remote)", when: "Jul 2023 – Oct 2025", pts: [
    "Built and implemented a student success framework that enhanced onboarding and lifecycle management, improving active user engagement by 25%.",
    "Defined and tracked KPIs across coach and student cohorts (adoption, retention, satisfaction), raising satisfaction scores by 30%.",
    "Partnered with Sales to identify upsell opportunities, driving expansion revenue and boosting conversions by 5%.",
    "Led structured student/coach conversations and delivered product insights to the roadmap team, ensuring platform updates reflected user needs." ] },
  { role: "B2B Product Marketer", org: "SkilledUpLife", where: "United Kingdom (Remote)", when: "Nov 2023 – Mar 2024", pts: [
    "Promoted brand campaigns across LinkedIn and X, achieving 50+ average interactions per post.",
    "Built and managed an Ambassador Program of 100+ participants, driving engagement and expanding brand visibility." ] },
  { role: "Customer Service Manager", org: "Fadama Farmers Microfinance Bank", where: "Nigeria", when: "2020 – 2022", pts: [
    "Managed 250+ customer accounts, executing onboarding, satisfaction tracking, and retention programs.",
    "Applied success metrics and customer feedback to refine services, improving referrals by 10%.",
    "Delivered in-branch customer onboarding and training programs, driving satisfaction and long-term adoption." ] },
];

export const CERTS: Cert[] = [
  { key: "scrum", title: "Scrum Fundamentals Certified (SFC™)", by: "SCRUMstudy · Certification exam", date: "March 12, 2025", ids: [["Certificate ID", "1070452"]], verify: "" },
  { key: "pmp", title: "Master Course in PMP, Project Management Professional", by: "Udemy · Instructor: Dr. José J", date: "January 18, 2024 · 1 total hour", ids: [["Certificate no", "UC-7200704f-41a3-479f-b880-feeaa059e8f4"], ["Reference no", "0004"]], verify: "https://ude.my/UC-7200704f-41a3-479f-b880-feeaa059e8f4" },
  { key: "productManager", title: "Become a Product Manager | Learn the Skills & Get the Job", by: "Udemy · Instructors: Cole Mercer, Evan Kimbrell", date: "July 10, 2023 · 13 total hours", ids: [["Certificate no", "UC-3c839549-a279-47f3-a6e5-389d4c798f89"], ["Reference no", "0004"]], verify: "https://ude.my/UC-3c839549-a279-47f3-a6e5-389d4c798f89" },
];

export const SKILLS: string[] = ["Lifecycle Management","Customer Onboarding","Customer Health Scores","Adoption","Expansion Revenue","Renewal Negotiation","Churn Prevention","Escalation Management","KPI Alignment","Process Building From Scratch","Executive Relationship Management"];
export const TOOLS: string[] = ["Intercom","HubSpot","Jira","Notion","Slack","Airtable","Google Analytics","Mixpanel","SurveyMonkey","Figma","WordPress","Visio","Upmind","Atarim"];
export const EDUCATION = "Bachelor of Business Administration (B.A.), Near East University, Turkish Republic of Northern Cyprus, 2017";

// ---- Case studies ----------------------------------------------------
// Text in [square brackets] renders as a highlighted placeholder to fill in.
export const CASES: CaseStudy[] = [
  { id: "arr", tab: "$240k ARR", title: "$240k ARR Portfolio", sub: "Account ownership · WordPress care plans (WP Care)", tags: ["Retention", "Expansion", "Account health"],
    kpis: [["$240k", "ARR owned"], ["80+", "accounts managed"], ["$5k", "expansion revenue"]],
    rows: [
      ["Context", "Owned a book of 80+ managed WordPress care accounts worth $240k in annual recurring revenue, responsible for renewals, health and growth."],
      ["Goal", "Protect recurring revenue, keep accounts healthy and grow the book through expansion. Target: renew 95% of ARR."],
      ["Approach", [
        ["Core care", "PHP upgrades, hacked site repair, safe WooCommerce updates, 2 to 10 site tasks, and response SLAs from 24 hours down to 4 hours by plan."],
        ["Pro+", "Site optimization, SEO foundations and database optimization."],
        ["VIP", "Core Web Vitals, agent readiness, plus functionality and accessibility monitoring."],
        ["Enterprise (by agreement)", "WP Rebuild, 24/7 support and uptime monitoring."],
        ["Reporting", "PHP version monitoring and a white-label WP Care report on every account, with legacy PHP exposure shown in each report."],
        ["Expansion", "Report upsell triggers flagged when an account needed more than its plan covered. [Add example]"]]],
      ["Communication", [
        ["Slack", "Day-to-day communication with the team and customers."],
        ["WP Maintain", "The CRM: account records, notes and renewal tracking."],
        ["SPP app", "Client work and reporting. [Confirm what you used it for]"],
        ["Email", "Formal updates, reports and renewal outreach."],
        ["Cadence", "Monthly check-in."]]],
      ["Complexities", [
        ["", "Different plan tiers (from 24-hour to 4-hour SLAs) meant different service levels inside one book."],
        ["", "Legacy PHP exposure on older sites had to be raised with customers without alarming them."]]],
      ["Results", "$240k ARR retained across 80+ accounts, 90+ accounts at 95%+ satisfaction, $5k in expansion revenue."],
    ],
    assessment: "This book proved I can own revenue, not just support customers. Reporting did the heavy lifting: showing each customer their PHP and site health made renewals and upgrades easier to discuss. Next time I would formalize health scoring sooner." },
  { id: "migration", tab: "400-site migration", title: "400-Account Migration", sub: "Project delivery · WordPress hosting migration to Pressable", tags: ["Migration", "WooCommerce", "Communication"],
    kpis: [["400+", "sites migrated"], ["< 5 min", "downtime per site"], ["10 min", "client hold window"]],
    rows: [
      ["Context", "Migrated 400+ customer WordPress websites from other hosting platforms to Pressable, keeping each site live and each customer informed."],
      ["Goal", "Move every site with minimal downtime and no lost data or orders, with customers who felt informed throughout."],
      ["Approach", [
        ["Automatic", "BlogVault handled the automatic migrations, which covered most sites."],
        ["Manual fallback", "Sites that broke during the automatic run were migrated manually: content and database exported, then migrated from the command line."],
        ["Verification", "Every site checked after cutover, with issues fixed the same day."]]],
      ["Communication", [
        ["Intercom", "All client communication: migration notices, hold messages and updates."],
        ["Intercom + Slack", "Internal communication between support, engineers and CS."],
        ["Tagging", "Tickets tagged \"migration\" so every migration conversation was easy to find."]]],
      ["Complexities", [
        ["", "Customers with strict uptime needs, especially WooCommerce and similar sites where orders can be missed during a cutover."],
        ["", "Some sites broke during automatic migration and needed a manual content and database migration from the command line."],
        ["", "Fitting the migration, client communication and site clean-up into a short hold window per client."]]],
      ["Results", "Downtime stayed under 5 minutes per site. Each client was put on hold for about 10 minutes, covering the communication and the site clean-up. All migration tickets were tagged for tracking."],
    ],
    assessment: "Communication discipline and the manual fallback kept the migration smooth. If I repeated it, I would separate technical from non-technical clients: technical clients get the short, detail-light notice and non-technical clients get more guidance and reassurance." },
  { id: "churn", tab: "Churn 5% → 3%", title: "Churn Reduction: 5% to 3%", sub: "Retention · Annual churn", tags: ["Churn", "Retention", "Process"],
    kpis: [["5% → 3%", "annual churn"], ["11 of 15", "at-risk accounts saved"], ["100%", "retention, 8 months (40+ accounts)"]],
    rows: [
      ["Context", "Annual churn on the book was 5%. Leadership wanted it lower without discounting. [Confirm]"],
      ["Goal", "Reduce annual churn from 5% to 3%."],
      ["Approach", [
        ["", "Identified churn reasons from cancellation and at-risk conversations."],
        ["", "Built an at-risk list and gave each account a save plan and an owner."],
        ["", "Added proactive touchpoints before renewals and after support issues."],
        ["", "Closed the loop with customers on feedback so they saw changes made. [Add specifics]"]]],
      ["Communication", [
        ["", "Email and Slack for outreach and internal escalation. [Confirm tools]"],
        ["", "Survey or feedback form to capture reasons and satisfaction. [Name the tool]"],
        ["", "Shared tracker or CRM view of at-risk accounts, reviewed [weekly]."]]],
      ["Complexities", [
        ["", "Churn has several causes (price, fit, service, business closure), so one fix does not work."],
        ["", "Small sample size: one account moves the percentage."],
        ["", "Some losses were outside our control. [Add how you separated controllable from uncontrollable churn]"]]],
      ["Results", "Churn down from 5% to 3%, 11 of 15 at-risk accounts saved, 100% retention over 8 months across 40+ accounts. [Add revenue impact]"],
    ],
    assessment: "The gain came from spotting risk early and having an owner for every at-risk account. Caveat: with a book this size, a point of churn is a few accounts, so I track the trend over time, not one period. [Add next steps]" },
];

export const REBUILDS: Rebuild[] = [
  { key: "housekeeping", name: "Housekeeping Cleaning", url: "housekeepingsw.com.au", href: "http://www.housekeepingsw.com.au/", tags: ["Website rebuild", "Online booking", "Conversion"], goal: "Help people understand the business in detail, the kind of services it provides, and give them an online booking system.", problem: "The business lacked a strong online presence and had no online booking system.", expect: "Revamp the website to include more information about the services, create a flow for conversion, and build an online booking system.", challenge: "No major challenges on this project.", quote: "The client was satisfied with the project, especially the booking system.", by: "Oskar Paino-Povey" },
  { key: "waitAWhile", name: "Wait a While", url: "waitawhile.com.au", href: "https://waitawhile.com.au/", tags: ["Website rebuild", "Gallery", "Sound"], goal: "Give users a virtual preview of the entire tour and let them capture memorable moments. The sound on arrival is important to create a wildlife feeling.", problem: "The website didn't have enough information or moments from the tours.", expect: "Revamp the website to have a natural feel and include memories from past events.", challenge: "Deciding which moments to include in the gallery. It took a while to settle on the best ones.", quote: "The client was happy with the website and the information included on it.", by: "Paul" },
  { key: "georgeHalls", name: "George Halls Auto Service", url: "georgehallsautoservice.com.au", href: "https://georgehallsautoservice.com.au/", tags: ["Website rebuild", "Online booking", "Conversion"], goal: "Revamp the website and set up an online booking system.", problem: "The online booking system was not working and traffic was not converting.", expect: "Set up a working online booking system and revamp the website to gain more conversions.", challenge: "No major challenges on this project.", quote: "The client was satisfied with the website redesign and the successful online booking system.", by: "Steven Hall" },
  { key: "oneTech", name: "One Tech Solutions", url: "onetechsolutions.com.au", href: "https://onetechsolutions.com.au/", tags: ["Website rebuild", "Logo redesign", "Lead generation"], goal: "Give users all the information at their fingertips and trigger calls to action so people reach out.", problem: "The website was outdated and was getting little traffic.", expect: "Revamp the website to generate more traffic and stronger calls to action.", challenge: "The main challenge was the conflict around the logo redesign and implementing it as per the client's request.", quote: "The client was satisfied with the rebuild and the logo redesign, which captures the simplicity he wanted. Traffic increased during post-launch QA.", by: "Russell" },
];

// ---- Personal ------------------------------------------------------
export const LIFE: string[] = [
  "Life experiences shape our beliefs, perceptions and actions, consciously or unconsciously. Mine is no different.",
  "One of my biggest challenges was my introverted nature. Although awkward and difficult at first, I overcame it over time, especially the social awkwardness. This has helped me in how I interact with people.",
  "I lived in Cyprus between 2013 and 2017 during my undergraduate days. I've also visited Doha, Dubai and Turkey. These experiences opened my eyes to how different cultures are from what I had thought.",
  "I've had setbacks that forced me to grow, and I'm grateful for them, because only through those setbacks was I able to grow and build mental fortitude.",
];
export const QUOTE: Quote = ["By experiencing both victory and defeat, running away and shedding tears, a man will become a man. It's okay to cry, but you have to move on.", "Red Haired Shanks"];
export const SOCCER: { quote: Quote; p: string; club: string; photos: [string, string][] } = { quote: ["No matter who you are, it's the simple things in life that lead you to believe you can achieve anything.", "Ronaldinho"], p: "There are many things football teaches people: teamwork, leadership, creativity, resilience, sportsmanship and more. The most elegant part of football, in my opinion, is the joy of fully expressing yourself.", club: "Liverpool FC",
  photos: [["team","Team photo before a match"],["dribble","Dribbling past a defender"],["seai","SEAI Football Tournament match"],["duel","One-on-one duel on the pitch"],["training","Training session"],["trophy","Trophy and medals ceremony"],["banners","Team with the KIBRIS CISA banners"]] };
export const CHESS: { quote: Quote; handle: string } = { quote: ["If you wait on luck to turn up, life becomes very boring.", "Mikhail Tal"], handle: "Neeno00" };
export const BOOKS: [string, string][] = [["The Holy Bible",""],["Start with Why","Simon Sinek"],["Like a Virgin: Secrets They Won't Teach You at Business School","Sir Richard Branson"],["The Subtle Art of Not Giving a Fuck","Mark Manson"],["The Leader Who Had No Title","Robin Sharma"],["The Richest Man in Babylon","George S. Clason"],["The Monk Who Sold His Ferrari","Robin Sharma"],["Shoe Dog","Phil Knight"],["The Psychology of Money","Morgan Housel"],["This Is Marketing","Seth Godin"]];
export const ANIME: Anime[] = [
  { t: "Vinland Saga", by: "Makoto Yukimura · Wit Studio / MAPPA", p: "A Viking-age epic set in early 11th-century Europe. It follows Thorfinn from a revenge-driven boy to a man searching for a life beyond violence.", take: "It unpacked a lot about Scandinavian culture and the Vikings, but the most intriguing part for me is the character development of Thorfinn." },
  { t: "One Piece", by: "Eiichiro Oda · Running since 1997", p: "Monkey D. Luffy and his crew sail in search of the legendary One Piece treasure. It is the best-selling manga series of all time.", take: "By far the greatest fictional story ever written, in my opinion. You have to watch or read it to relate." },
  { t: "One Punch Man", by: "ONE / Yusuke Murata · Madhouse / J.C.Staff", p: "Saitama is a hero who ends every fight with a single punch, and the series parodies superhero and shonen tropes. It began as a webcomic by ONE.", take: "The parody behind the anime is amazing, and it is more enjoyable if you get the humor behind it." },
  { t: "Bleach", by: "Tite Kubo · Studio Pierrot", p: "Ichigo Kurosaki becomes a Soul Reaper and defends the living from Hollows. Thousand-Year Blood War brought the Quincy war to the screen in 2022.", take: "\"Bankai\" gives me goosebumps every time I hear that word. The clash between Soul Reapers, Quincys and humans is an interesting storyline for me." },
  { t: "Jujutsu Kaisen", by: "Gege Akutami · MAPPA", p: "A dark fantasy about Yuji Itadori and the sorcerers who fight cursed spirits. The manga ended in 2024.", take: "My favorite character is Gojo, and his laid-back personality is really impressive. Fair warning: don't fall in love with a character in JJK. Don't say I didn't tell you." },
];
export const GAMING = "Gaming is something I enjoy doing for the thrill of it. I enjoy adventures with amazing storylines, but competing with friends on EA Football, nothing beats that.";
export const RESEARCH: { title: string; p: string; tags: string[] } = { title: "The psychology behind individual purchasing decisions", p: "I want to understand why people buy. My research looks at the emotional triggers behind individual decisions, the environmental factors that shape them, and how the rise of AI is changing the way people choose.", tags: ["Emotional triggers", "Environmental factors", "AI and decision-making"] };
