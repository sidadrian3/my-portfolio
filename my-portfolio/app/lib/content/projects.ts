import type { Tech } from "./tech";

export type ProjectLink = { label: string; url: string };

// phoneSrc is a 4:3 version, because the 2:1 image is unreadable on a small screen
export type ProjectImage = { src: string; phoneSrc: string; alt: string };

export type ProjectScreen = ProjectImage & { label: string };

export type ProjectStatus = "beta" | "in progress";

export type Project = {
  slug: string;
  title: string;
  year: number;
  status: ProjectStatus;
  summary: string;
  // One concrete fact, shown without opening "More"
  detail: string;
  note?: string;
  description: string;
  stack: Tech[];
  links?: ProjectLink[];
  // Demo data only. The first one is the cover.
  screens: ProjectScreen[];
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
      "Its AI advisor, powered by Claude, answers questions about your spending using your own data.",
    note: "Planned for me and my family first, maybe for everyone someday. Expect bugs.",
    description:
      "A household finance app. Plan the month's bills, budgets and savings, see what's left that's safe to spend, then track your spending against the plan. Family members can share one household, and you can install it on your phone like an app.",
    stack: ["Next.js", "Supabase", "Drizzle", "TanStack Query", "Claude"],
    links: [
      { label: "Open app (sign-in)", url: "https://finance-app-wluh-eight.vercel.app" },
    ],
    screens: [
      {
        src: "/projects/finance-app-card.png",
        phoneSrc: "/projects/finance-app-card-phone.png",
        label: "Overview",
        alt: "BLOOM Finance App: what is safe to spend this month, and the accounts page with a card for each bank.",
      },
      {
        src: "/projects/finance-app-accounts.png",
        phoneSrc: "/projects/finance-app-accounts-phone.png",
        label: "Accounts",
        alt: "Accounts page: a card in each bank's or e-wallet's own colours, with its logo and balance.",
      },
      {
        src: "/projects/finance-app-plan.png",
        phoneSrc: "/projects/finance-app-plan-phone.png",
        label: "Plan",
        alt: "Plan page: income, less bills, plans and savings, leaves what is safe to spend.",
      },
      {
        src: "/projects/finance-app-transactions.png",
        phoneSrc: "/projects/finance-app-transactions-phone.png",
        label: "Transactions",
        alt: "Transactions page: December's spending as a list, beside a calendar with each day's total.",
      },
      {
        src: "/projects/finance-app-goals.png",
        phoneSrc: "/projects/finance-app-goals-phone.png",
        label: "Goals",
        alt: "Goals page: progress on an emergency fund and a trip to Japan.",
      },
      {
        src: "/projects/finance-app-ask.png",
        phoneSrc: "/projects/finance-app-ask-phone.png",
        label: "Ask",
        alt: "Ask page: suggested questions about the month, above a box to type your own.",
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
      "A management system I custom-built for a client who owns a small rental property. It bills rent and water, keeps track of payments, and sends reminders by email and in the app. Tenants can see their bills and report a payment, then staff confirm it. Still in progress, and the code is private.",
    stack: [
      "Next.js",
      "NestJS",
      "Supabase",
      "Drizzle",
      "TanStack Query",
      "Resend",
    ],
    screens: [
      {
        src: "/projects/apartment-system-overview.png",
        phoneSrc: "/projects/apartment-system-overview-phone.png",
        label: "Overview",
        alt: "Apartment System: the owner's dashboard and collections pages, and the bills page a tenant sees on a phone.",
      },
      {
        src: "/projects/apartment-system-water-billing.png",
        phoneSrc: "/projects/apartment-system-water-billing-phone.png",
        label: "Water billing",
        alt: "Water billing page: the steps from reading meters to generating bills, above a list of past periods.",
      },
      {
        src: "/projects/apartment-system-tenant-portal.png",
        phoneSrc: "/projects/apartment-system-tenant-portal-phone.png",
        label: "Tenant portal",
        alt: "Tenant's bills page: the next rent due with a Pay button, above past rent and water bills.",
      },
      {
        src: "/projects/apartment-system-announcements.png",
        phoneSrc: "/projects/apartment-system-announcements-phone.png",
        label: "Announcements",
        alt: "Announcements page: notices about a water interruption, meter reading and garbage collection.",
      },
    ],
    accent: { dark: "#8fa4ec", light: "#1e3a8a" },
  },
];
