export type TimelineEntry = {
  org: string;
  role: string;
  start: string;
  end?: string;
  line: string;
  current?: boolean;
};

export const experience: TimelineEntry[] = [
  {
    org: "BANSAG",
    role: "Full-stack developer",
    start: "2026",
    line: "a startup a few of us from school started, to build systems for our community. it's shelved now.",
  },
  {
    org: "SAMAHAN Systems and Development",
    role: "Back-end developer",
    start: "2025",
    end: "2026",
    line: "ADTO is where Ateneo de Davao students find and join university events. i extended the back end for organizations and event announcements with better validation, error handling and role checks, and wrote unit tests for organizations. later i added editing and deleting registrations to the admin site.",
  },
  {
    org: "Orange & Bronze",
    role: "Software engineering intern",
    start: "2025",
    line: "a workshop-based internship. our mentor gave us a codebase and challenged us to spot the code smells, then refactor it into a cleaner design that follows good coding principles.",
  },
];

export const education: TimelineEntry[] = [
  {
    org: "Ateneo de Davao University",
    role: "BS Computer Science",
    start: "2022",
    line: "",
  },
  {
    org: "Brokenshire College of Toril",
    role: "Senior high, STEM strand",
    start: "2020",
    line: "",
  },
];
