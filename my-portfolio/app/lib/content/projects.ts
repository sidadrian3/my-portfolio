import type { Tech } from "./tech";

export type ProjectLink = { label: string; url: string };

// phoneSrc is a 4:3 crop, because the 2:1 image is unreadable on a small screen
export type ProjectImage = { src: string; phoneSrc: string; alt: string };

export type ProjectStatus = "beta" | "in progress";

export type Project = {
  slug: string;
  title: string;
  year: number;
  status: ProjectStatus;
  summary: string;
  // One concrete engineering fact, shown without opening "how it works"
  detail: string;
  note?: string;
  description: string;
  stack: Tech[];
  links?: ProjectLink[];
  image?: ProjectImage;
  accent: { dark: string; light: string };
};

export const projects: Project[] = [
  {
    slug: "finance-app",
    title: "BLOOM Finance App",
    year: 2026,
    status: "beta",
    summary: "know what's safe to spend, after every bill and goal.",
    detail:
      "ask its AI advisor about your spending: claude decides what to look up, and the database does the adding.",
    note: "planned for me, my girlfriend and our family to use, maybe for everyone someday. expect bugs.",
    description:
      "a household finance app built around one loop: plan the month, see what's safe to spend, then track plan against actual as it goes. safe to spend is the month's expected income, less what bills, category plans and savings already claim. households have owners and members, and it installs as a PWA.",
    stack: ["Next.js", "Supabase", "Drizzle", "TanStack Query", "Claude"],
    links: [
      { label: "open app (sign-in)", url: "https://finance-app-wluh-eight.vercel.app" },
    ],
    image: {
      src: "/projects/finance-app-screens.png",
      phoneSrc: "/projects/finance-app-phone.png",
      alt: "BLOOM Finance App with demo data: the total balance and what is safe to spend this month.",
    },
    accent: { dark: "#8fae86", light: "#123351" },
  },
  {
    slug: "apartment-system",
    title: "Apartment System",
    year: 2026,
    status: "in progress",
    summary: "rent and metered water billing, built for one client's rental property.",
    detail: "the owner, staff and tenants each get their own portal.",
    description:
      "a management system i custom-built for a client who owns a small rental property. it's for that property only, not open to the public. rent is billed on each tenant's own rent day; water is billed for every unit at once, from sub-meter readings and the water district's bill. tenants pay in cash or by transfer and report it, staff confirm it, and reminders go out by email and in the app. still in progress, and the code stays private.",
    stack: [
      "Next.js",
      "NestJS",
      "Supabase",
      "Drizzle",
      "TanStack Query",
      "Resend",
    ],
    image: {
      src: "/projects/apartment-system-login.png",
      phoneSrc: "/projects/apartment-system-login-phone.png",
      alt: "Apartment System sign-in page, with the Anita's Apartment logo above the email and password fields.",
    },
    accent: { dark: "#8fa4ec", light: "#1e3a8a" },
  },
];
