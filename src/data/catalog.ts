/** One solved problem and the system built for it. Array order is page order. */
export type Project = {
  id: string;
  category: string;
  question: string;
  name: string;
  kind: string;
  description: string;
  flow: string[];
  focus: string[];
  image?: string;
  /** Mobile screenshot of the same site (640x1385), shown on a phone in front of the laptop. */
  mobile?: string;
  imageAlt?: string;
  link?: string;
  /** Real-time system: the flow shows a moving marker. */
  live?: boolean;
  /** Many actors entering at once (YMP). */
  fanIn?: boolean;
  /** Phone screenshots, shown side by side in phone frames (used instead of image). */
  images?: string[];
  /** Where it was built (employer), shown as a credit line. */
  at?: string;
};

/** The first FEATURED are shown in full; the rest as cards. */
export const FEATURED = 3;

export const problems: Project[] = [
  {
    id: "ymp", category: "Real-time", at: "Nascode",
    question: "How do you make thousands of actions count in real time?",
    name: "YMP", kind: "Voting system",
    description: "Live voting windows where many voters act at the same moment. Built with SignalR to stay accurate under concurrency: on election day it handled up to 2M requests and 30,000 votes, with results people could trust.",
    flow: ["Voters", "System", "Validate", "Count", "Result"],
    focus: ["Real-time voting", "High-concurrency integrity", "Live voting windows", "Accurate results", "ASP.NET", "SignalR"],
    image: "/img/ymp.webp", mobile: "/img/ymp-m.webp", imageAlt: "The YMP voting platform homepage", link: "https://www.ymplebanon.com/", live: true, fanIn: true,
  },
  {
    id: "cccl", category: "Payments", at: "Nascode",
    question: "How do you turn a donation into a reliable transaction?",
    name: "CCCL", kind: "Donation platform",
    description: "A donation platform for one-time and recurring giving: an ASP.NET Web API with an Angular front end, integrated payment providers and webhook-driven transaction workflows.",
    flow: ["Problem", "Payment", "Webhook", "Database", "Confirmation"],
    focus: ["ASP.NET Web API", "Angular", "Stripe", "Areeba", "Monty", "SQL"],
    image: "/img/cccl.webp", mobile: "/img/cccl-m.webp", imageAlt: "The CCCL donation platform homepage", link: "https://www.cccl.org.lb/",
  },
  {
    id: "carryon", category: "Delivery", at: "Gtonics",
    question: "How do you send a package with someone already making the trip?",
    name: "CarryOn", kind: "Community delivery app",
    description: "A community-driven delivery app: senders post a package, travellers already making the trip carry it for a reward, AI matches packages to trips and every package is tracked to delivery. A Flutter app backed by Laravel APIs and an admin dashboard.",
    flow: ["Sender", "Package", "AI match", "Traveller", "Delivery"],
    focus: ["Community delivery", "AI package matching", "Tracking", "Rewards", "Flutter", "Laravel APIs", "Admin dashboard"],
    images: ["/img/carryon-1.webp", "/img/carryon-2.webp", "/img/carryon-3.webp"], imageAlt: "CarryOn app screens", link: "https://play.google.com/store/apps/details?id=com.sushMartionic.App",
  },
  {
    id: "medvault", category: "Healthcare", at: "Gtonics",
    question: "How do you put a patient's lab results in their pocket, securely?",
    name: "MedVault", kind: "Healthcare app",
    description: "A healthcare app connecting patients with trusted clinics, so lab results can be viewed, tracked and managed securely from anywhere. One Flutter codebase for iOS and Android.",
    flow: ["Patient", "Mobile app", "API", "Clinic", "Results"],
    focus: ["Healthcare", "Lab results", "Clinic connection", "Secure records", "Flutter", "iOS + Android"],
    images: ["/img/medvault-1.webp", "/img/medvault-2.webp", "/img/medvault-3.webp"], imageAlt: "MedVault app screens", link: "https://play.google.com/store/apps/details?id=com.gtonics.medvault",
  },
  {
    id: "unipak", category: "E-commerce", at: "Nascode",
    question: "How do you turn a product catalog into a complete shopping experience?",
    name: "Unipak", kind: "The Shop",
    description: "A complete store for a packaging manufacturer: catalog, cart, checkout and orders, with an API and a database behind every step.",
    flow: ["Product", "Catalog", "Cart", "Checkout", "Order"],
    focus: ["E-commerce", "Catalog", "Cart", "Checkout", "Orders", "API", "Database"],
    image: "/img/unipak.webp", mobile: "/img/unipak-m.webp", imageAlt: "Unipak The Shop homepage", link: "https://www.unipaktheshop.com/",
  },
  {
    id: "gs1", category: "Business systems", at: "Nascode",
    question: "How do you replace a manual business process with software?",
    name: "GS1", kind: "Barcode system",
    description: "Replaced a manual process for issuing barcodes, invoices and certificates with an ASP.NET system and a database behind it.",
    flow: ["Data", "Barcode", "Invoice", "Certificate"],
    focus: ["Barcode generation", "Invoices", "Certificates", "ASP.NET", "Database"],
    image: "/img/gs1.webp", mobile: "/img/gs1-m.webp", imageAlt: "The GS1 Lebanon barcode search", link: "https://www.gs1lebanon.org/",
  },
  {
    id: "elhabib", category: "Real estate", at: "Nascode",
    question: "How do you turn complex property data into a simple digital experience?",
    name: "Mohamad Elhabib", kind: "Real estate platform",
    description: "Property listings built on ASP.NET Core with Razor Pages, with the business logic, calculators and lead integrations behind them, presented simply.",
    flow: ["Property", "Business logic", "Calculator", "API", "Lead"],
    focus: ["Real estate", "Business logic", "Property systems", "APIs", "Calculators", "Lead integrations", "ASP.NET Core", "Razor Pages"],
    image: "/img/alhabib.webp", mobile: "/img/alhabib-m.webp", imageAlt: "The Mohamad Elhabib Real Estate platform homepage", link: "https://alhabib.37-187-35-120.plesk.page/",
  },
  {
    id: "daftro", category: "Accounting",
    question: "How do you make bookkeeping simple enough to run a business on?",
    name: "Daftro", kind: "Accounting system",
    description: "Online accounting for businesses and freelancers: invoices, bills, bank reconciliation and VAT in one place, with reports that stay up to date. Works in Arabic, French and English. A React web app on a .NET backend and PostgreSQL, with a Flutter mobile app.",
    flow: ["Invoice", "Payment", "Bank", "Reconcile", "Report"],
    focus: ["Invoicing", "Bills & expenses", "Bank reconciliation", "VAT", "Reports", "Arabic · French · English", "React", ".NET", "PostgreSQL", "Flutter"],
    image: "/img/daftro.webp", mobile: "/img/daftro-m.webp", imageAlt: "The Daftro accounting platform homepage", link: "https://daftro.com/",
  },
  {
    id: "thisislebanon", category: "News", at: "Gtonics",
    question: "How do you get breaking news to readers the minute it happens?",
    name: "This Is Lebanon", kind: "News app",
    description: "A Flutter news app with Lebanese, regional and world news minute by minute, breaking-news push notifications, sharing to social apps and a dark mode.",
    flow: ["Newsroom", "API", "App", "Push", "Reader"],
    focus: ["News", "Breaking-news push", "Live feed", "Sharing", "Dark mode", "Flutter"],
    images: ["/img/thisislebanon-1.webp", "/img/thisislebanon-2.webp", "/img/thisislebanon-3.webp"], imageAlt: "This Is Lebanon app screens", link: "https://play.google.com/store/apps/details?id=com.herelebanon.gtonics.mobile",
  },
  {
    id: "linkled", category: "Marketplace",
    question: "How do you put a whole lighting catalog and its suppliers in one app?",
    name: "Linkled", kind: "Lighting marketplace app",
    description: "A Flutter app for the lighting trade: products browsed by category and brand, product pages with supplier details, and chat between buyers and sellers.",
    flow: ["Buyer", "Catalog", "Product", "Supplier", "Chat"],
    focus: ["Product catalog", "Categories & brands", "Supplier details", "Buyer–seller chat", "Flutter"],
    images: ["/img/linkled-1.webp", "/img/linkled-2.webp", "/img/linkled-3.webp"], imageAlt: "Linkled app screens", link: "https://play.google.com/store/apps/details?id=com.linkled.app",
  },
];

export const more: { name: string; kind: string; platform: string; link?: string }[] = [
  { name: "AiPoker", kind: "Real-time mobile game", platform: "Flutter", link: "https://ai9poker.com/install" },
  { name: "THD", kind: "Dress rental", platform: "Android", link: "https://play.google.com/store/apps/details?id=com.nascode.thehourdress" },
  { name: "Piscover", kind: "Places guide", platform: "Android", link: "https://play.google.com/store/apps/details?id=com.nascode.placebook" },
  { name: "Yerker", kind: "Music streaming", platform: "Android", link: "https://play.google.com/store/apps/details?id=com.nascode.yerker" },
  { name: "Nascode App", kind: "Client app", platform: "Flutter", link: "https://play.google.com/store/apps/details?id=com.nascode.app" },
  { name: "Custom dashboard", kind: "Internal tool · link available upon request", platform: "Web" },
  { name: "Custom CMS", kind: "Content management · link available upon request", platform: "Web" },
  { name: "Custom CRM", kind: "Client management · link available upon request", platform: "Web" },
  { name: "Swah Design", kind: "Website", platform: "Web", link: "https://swah.51-77-214-141.plesk.page/" },
  { name: "Vernate Group", kind: "Website", platform: "Web", link: "https://www.vernategroup.com/" },
  { name: "YallaPlay", kind: "Reservation system · link available upon request", platform: "Web" },
];

export const approach: { key: string; stack: string }[] = [
  { key: "Mobile", stack: "Flutter / Kotlin" },
  { key: "Web", stack: "Angular / ASP.NET" },
  { key: "Backend", stack: ".NET / APIs" },
  { key: "Data", stack: "MSSQL / MySQL / PostgreSQL" },
  { key: "Payments", stack: "Stripe / Areeba / Monty" },
  { key: "Real-time", stack: "SignalR / live systems" },
  { key: "AI", stack: "AI APIs / n8n" },
  { key: "Automation", stack: "n8n / workflows" },
];

export const process: { name: string; line: string }[] = [
  { name: "Understand", line: "Start with the actual problem, not the technology." },
  { name: "Architect", line: "Design the system before building the pieces." },
  { name: "Build", line: "Turn the architecture into maintainable software." },
  { name: "Integrate", line: "Connect APIs, payments, services and data." },
  { name: "Test", line: "Break it before anyone else can." },
  { name: "Ship", line: "Move from development to production." },
  { name: "Improve", line: "Software doesn't end at release." },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Mobile", items: ["Kotlin", "Jetpack Compose", "Flutter", "Dart", "Ionic"] },
  { group: "Web", items: ["C#", "ASP.NET", ".NET Core", "VB.NET", "Angular", "React", "TypeScript", "Laravel", "PHP"] },
  { group: "Data", items: ["MSSQL", "MySQL", "PostgreSQL", "SQL"] },
  { group: "AI", items: ["Claude Code", "ChatGPT API", "n8n"] },
  { group: "Architecture", items: ["MVVM", "Clean Architecture", "REST APIs"] },
  { group: "Delivery", items: ["Git", "GitHub Actions", "CI/CD pipelines", "Docker"] },
];

/** srcset for a 640px-wide screenshot plus its 320px copy (name-320.webp, or name-640 -> name-320). */
export const srcSet640 = (src: string) => `${src.replace(/(-640)?\.webp$/, "-320.webp")} 320w, ${src} 640w`;
