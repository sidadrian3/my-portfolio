import type { Tech } from "./tech";

export type ProjectLink = { label: string; url: string };

// phoneSrc is a 4:3 crop, because the 2:1 image is unreadable on a small screen
export type ProjectImage = { src: string; phoneSrc: string; alt: string };

export type ProjectScreen = ProjectImage & { caption: string };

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
  // Shown inside "how it works"
  screens?: ProjectScreen[];
  accent: { dark: string; light: string };
};

export const projects: Project[] = [
  {
    slug: "finance-app",
    title: "BLOOM Finance App",
    year: 2026,
    status: "beta",
    summary: "Know what's safe to spend, after every bill and goal.",
    detail:
      "Ask its AI advisor about your spending: Claude decides what to look up, and the database does the adding.",
    note: "Planned for me, my girlfriend and our family to use, maybe for everyone someday. Expect bugs.",
    description:
      "A household finance app built around one loop: plan the month, see what's safe to spend, then track plan against actual as it goes. Safe to spend is the month's expected income, less what bills, category plans and savings already claim. Households have owners and members, and it installs as a PWA.",
    stack: ["Next.js", "Supabase", "Drizzle", "TanStack Query", "Claude"],
    links: [
      { label: "Open app (sign-in)", url: "https://finance-app-wluh-eight.vercel.app" },
    ],
    image: {
      src: "/projects/finance-app-dashboard.png",
      phoneSrc: "/projects/finance-app-dashboard-phone.png",
      alt: "BLOOM Finance App with demo data: the total balance and what is safe to spend this month.",
    },
    screens: [
      {
        src: "/projects/finance-app-accounts.png",
        phoneSrc: "/projects/finance-app-accounts-phone.png",
        alt: "Accounts page with demo data: a card in each bank's or e-wallet's own colours, with its logo and balance.",
        caption: "Accounts: every bank and e-wallet on its own card, with one total.",
      },
    ],
    accent: { dark: "#8fae86", light: "#123351" },
  },
  {
    slug: "apartment-system",
    title: "Apartment System",
    year: 2026,
    status: "in progress",
    summary: "Rent and metered water billing, built for one client's rental property.",
    detail: "The owner, staff and tenants each get their own portal.",
    description:
      "A management system I custom-built for a client who owns a small rental property. It's for that property only, not open to the public. Rent is billed on each tenant's own rent day; water is billed for every unit at once, from sub-meter readings and the water district's bill. Tenants pay in cash or by transfer and report it, staff confirm it, and reminders go out by email and in the app. Still in progress, and the code stays private.",
    stack: [
      "Next.js",
      "NestJS",
      "Supabase",
      "Drizzle",
      "TanStack Query",
      "Resend",
    ],
    image: {
      src: "/projects/apartment-system-dashboard.png",
      phoneSrc: "/projects/apartment-system-dashboard-phone.png",
      alt: "Apartment System with demo data: the owner's dashboard, and the bills page a tenant sees on a phone.",
    },
    screens: [
      {
        src: "/projects/apartment-system-collections.png",
        phoneSrc: "/projects/apartment-system-collections-phone.png",
        alt: "Collections page with demo data: rent, water and charges collected in December, and what each tenant still owes.",
        caption: "Collections: who has paid this month, and who still owes.",
      },
      {
        src: "/projects/apartment-system-water-billing.png",
        phoneSrc: "/projects/apartment-system-water-billing-phone.png",
        alt: "Water billing page with demo data: the steps from reading meters to generating bills, above a list of past periods.",
        caption: "Water billing: read the meters, enter the water district's bill, generate everyone's bills.",
      },
      {
        src: "/projects/apartment-system-units.png",
        phoneSrc: "/projects/apartment-system-units-phone.png",
        alt: "Units page with demo data: each unit's rent, status and tenant.",
        caption: "Units: rent, status and tenant for each one.",
      },
    ],
    accent: { dark: "#8fa4ec", light: "#1e3a8a" },
  },
];
