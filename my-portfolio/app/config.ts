// Vercel sets this to the custom domain, or to the project's own address without one
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metaData = {
  baseUrl: productionHost ? `https://${productionHost}` : "http://localhost:3000",
  title: "Sid Adrian Digamon",
  name: "Sid",
  role: "full-stack developer from davao",
  description:
    "full-stack developer and cs grad from davao. projects, experience, and what i'm listening to.",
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
