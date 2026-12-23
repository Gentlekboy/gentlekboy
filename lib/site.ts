/** Single source of truth for identity and URLs used in metadata, structured data and llms.txt. */
export const site = {
  url: "https://www.kufreudoh.com",
  name: "Kufre Udoh",
  alternateNames: ["Kufreabasi Udoh", "Gentlekboy"],
  title: "Kufre Udoh, Mobile & Web Software Engineer",
  description:
    "Kufre Udoh is a React Native and web software engineer in Lagos, Nigeria, building mobile apps at PiggyVest. Previously at Stanbic IBTC.",
  jobTitle: "Mobile Engineer",
  employer: { name: "PiggyVest", url: "https://www.piggyvest.com" },
  email: "udoh.kufre.m@gmail.com",
  location: { locality: "Lagos", country: "NG" },
  education: "University of Uyo",
  skills: [
    "React Native",
    "React",
    "Next.js",
    "TypeScript",
    "Expo",
    "Angular",
    "Kotlin",
    "Android",
    "iOS",
    "Firebase",
    "Supabase",
  ],
  profiles: {
    github: "https://github.com/Gentlekboy",
    linkedin: "https://www.linkedin.com/in/gentlekboy/",
  },
} as const;
