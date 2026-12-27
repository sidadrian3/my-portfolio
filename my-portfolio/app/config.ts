// Vercel sets this to the custom domain, or to the project's own address without one
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metaData = {
  baseUrl: productionHost ? `https://${productionHost}` : "http://localhost:3000",
  title: "Sid Adrian Digamon",
  name: "Sid",
  role: "Full-stack developer from Davao",
  description:
    "Full-stack developer and CS grad from Davao. Projects, experience, and what I'm listening to.",
  ogImage: "/og",
};

// Path to a PDF in public/, e.g. "/resume.pdf"; the intro hides the button while null.
export const resumePath: string | null = null;

export const socialLinks = {
  github: "https://github.com/sidadrian3",
  linkedin: "https://www.linkedin.com/in/sid-adrian-digamon-b885a3323/",
  instagram: "https://www.instagram.com/sidadrian/",
  facebook: "https://www.facebook.com/adrian.digamon",
  email: "sidadrian3@gmail.com",
};
