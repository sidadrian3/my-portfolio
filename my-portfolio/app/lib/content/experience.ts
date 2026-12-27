export type TimelineEntry = {
  org: string;
  role: string;
  start: string;
  end?: string;
  line: string;
  summary?: string;
  status?: "On hold";
  current?: boolean;
};

export function yearsLabel({ start, end, current }: TimelineEntry): string {
  if (end) return `${start}–${end}`;
  return current ? `${start}–now` : start;
}

const bansag: TimelineEntry = {
  org: "BANSAG",
  role: "Full-stack developer",
  start: "2026",
  line: "A startup a few of us from school started, to build systems for our community.",
  summary: "A few of us from school started it to build systems for our community.",
  status: "On hold",
};

const samahan: TimelineEntry = {
  org: "SAMAHAN Systems and Development",
  role: "Back-end developer",
  start: "2025",
  end: "2026",
  summary:
    "Back end and admin features for ADTO, where Ateneo de Davao students find and join university events.",
  line: "ADTO is where Ateneo de Davao students find and join university events. I extended the back end for organizations and event announcements with better validation, error handling and role checks, and wrote unit tests for organizations. Later I added editing and deleting registrations to the admin site.",
};

const orangeAndBronze: TimelineEntry = {
  org: "Orange & Bronze",
  role: "Software engineering intern",
  start: "2025",
  summary:
    "A workshop-based internship: spot the code smells, then refactor into a cleaner design.",
  line: "A workshop-based internship. Our mentor gave us a codebase and challenged us to spot the code smells, then refactor it into a cleaner design that follows good coding principles.",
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
    role: "Senior high, STEM strand",
    start: "2020",
    line: "",
  },
];
