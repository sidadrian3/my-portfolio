import { socialLinks } from "app/config";

export type ContactRow = { label: string; handle: string; href: string; copy?: boolean };

export const contacts: ContactRow[] = [
  { label: "Email", handle: socialLinks.email, href: `mailto:${socialLinks.email}`, copy: true },
  { label: "LinkedIn", handle: "sid-adrian-digamon", href: socialLinks.linkedin },
  { label: "GitHub", handle: "sidadrian3", href: socialLinks.github },
  { label: "Instagram", handle: "@sidadrian", href: socialLinks.instagram },
  { label: "Facebook", handle: "adrian.digamon", href: socialLinks.facebook },
];

export type NoteTopic = { id: "work" | "project" | "hi"; label: string; subject: string };

export const noteTopics: NoteTopic[] = [
  { id: "work", label: "A job or internship", subject: "Work opportunity" },
  { id: "project", label: "A project", subject: "Project idea, want to build something?" },
  { id: "hi", label: "Just saying hi", subject: "Hi Sid, found your site" },
];

export const defaultSubject = "Hello from your site";
