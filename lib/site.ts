export const site = {
  name: "Russell Allyn",
  email: "rcallyn@outlook.com",
  linkedin: "https://www.linkedin.com/in/russell-allyn-b80233268",
  github: "https://github.com/rcallyn",
  resume: "/Russell-Allyn-Resume.pdf",
  description:
    "Computer engineering student at Penn State. Analog circuits, a pipelined processor, and software in daily use.",
};

// Vercel sets this at build time, so shared links resolve to the live address.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
