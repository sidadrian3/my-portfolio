export type TimelineEntry = {
  org: string;
  role: string;
  start: string;
  end?: string;
  line: string;
  summary?: string;
  status?: "on hold";
  current?: boolean;
};

export function yearsLabel({ start, end, current }: TimelineEntry): string {
  if (end) return `${start}–${end}`;
  return current ? `${start}–now` : start;
}

const bansag: TimelineEntry = {
  org: "BANSAG",
  role: "full-stack developer",
  start: "2026",
  line: "a startup a few of us from school started, to build systems for our community.",
  summary: "a few of us from school started it to build systems for our community.",
  status: "on hold",
};

const samahan: TimelineEntry = {
  org: "SAMAHAN Systems and Development",
  role: "back-end developer",
  start: "2025",
  end: "2026",
  summary:
    "back end and admin features for ADTO, where Ateneo de Davao students find and join university events.",
  line: "ADTO is where Ateneo de Davao students find and join university events. i extended the back end for organizations and event announcements with better validation, error handling and role checks, and wrote unit tests for organizations. later i added editing and deleting registrations to the admin site.",
};

const orangeAndBronze: TimelineEntry = {
  org: "Orange & Bronze",
  role: "software engineering intern",
  start: "2025",
  summary:
    "a workshop-based internship: spot the code smells, then refactor into a cleaner design.",
  line: "a workshop-based internship. our mentor gave us a codebase and challenged us to spot the code smells, then refactor it into a cleaner design that follows good coding principles.",
};

// Newest first, for About's timeline
export const experience = [bansag, samahan, orangeAndBronze];

// Home opens on the role with the most to show
export const homeExperience = [samahan, bansag, orangeAndBronze];

export const education: TimelineEntry[] = [
  {
    org: "Ateneo de Davao University",
    role: "BS Computer Science",
    start: "2022",
    end: "2026",
    line: "Graduated Magna Cum Laude.",
  },
  {
    org: "Brokenshire College of Toril",
    role: "senior high, STEM strand",
    start: "2020",
    line: "",
  },
];
