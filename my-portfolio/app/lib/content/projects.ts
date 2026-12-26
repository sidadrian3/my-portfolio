import type { Tech } from "./tech";

export type ProjectLink = { label: string; url: string };

export type ProjectStatus = "beta" | "in progress";

export type Project = {
  slug: string;
  title: string;
  year: number;
  kind: "web" | "mobile";
  status: ProjectStatus;
  summary: string;
  note?: string;
  description: string;
  stack: Tech[];
  links?: ProjectLink[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  tint: string;
  accent: { dark: string; light: string };
};

export const projects: Project[] = [
  {
    slug: "finance-app",
    title: "BLOOM Finance App",
    year: 2026,
    kind: "web",
    status: "beta",
    featured: true,
    summary: "know what's safe to spend, after every bill and goal.",
    note: "planned for me, my girlfriend and our family to use, maybe for everyone someday. still in development: this beta works, but expect bugs.",
    description:
      "A household finance app built around one loop: plan the month, see what's safe to spend, then track plan against actual as it goes. Safe to spend is the month's expected income, less what bills, category plans and savings already claim. Households have owners and members, and it installs as a PWA. Its AI advisor answers questions about your spending: Claude decides what to look up, and the database does the adding.",
    stack: ["Next.js", "Supabase", "Drizzle", "TanStack Query", "Claude"],
    links: [
      { label: "open app", url: "https://finance-app-wluh-eight.vercel.app" },
    ],
    image: "/projects/finance-app-screens.png",
    imageAlt:
      "BLOOM Finance App on a computer and a phone, with demo data: total balance, what is safe to spend this month, accounts and upcoming bills.",
    tint: "#2b4f6e",
    accent: { dark: "#8fae86", light: "#123351" },
  },
  {
    slug: "apartment-system",
    title: "Apartment System",
    year: 2026,
    kind: "web",
    status: "in progress",
    summary: "rent and metered water billing, built for one client's rental property.",
    description:
      "A management system I custom-built for a client who owns a small rental property. It's for that property only, not open to the public. Rent is billed on each tenant's own rent day; water is billed for every unit at once, from sub-meter readings and the water district's bill. Tenants pay in cash or by transfer and report it, staff confirm it, and reminders go out by email and in the app. The owner, staff and tenants each get their own portal. Still in progress, and the code stays private.",
    stack: [
      "Next.js",
      "NestJS",
      "Supabase",
      "Drizzle",
      "TanStack Query",
      "Resend",
    ],
    tint: "#1e3a8a",
    accent: { dark: "#8fa4ec", light: "#1e3a8a" },
  },
];
