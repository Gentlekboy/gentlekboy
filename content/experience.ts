export interface Experience {
  start: string;
  end: string;
  role: string;
  company: string;
  url?: string;
  summary: string;
  tags: string[];
}

export const experience: Experience[] = [
  {
    start: "Oct 2026",
    end: "Present",
    role: "Mobile Engineer",
    company: "PiggyVest",
    url: "https://www.piggyvest.com",
    summary:
      "Turning designs into React Native features for PiggyVest's iOS and Android apps, then walking each one past Product, Design, and QA all the way to the App Store and Google Play.",
    tags: ["React Native", "TypeScript", "iOS", "Android"],
  },
  {
    start: "May 2022",
    end: "Oct 2026",
    role: "Software Engineer",
    company: "Stanbic IBTC",
    url: "https://www.stanbicibtcbank.com",
    summary:
      "Taught the bank's mobile app to notice where you are and tell you something useful about it. Built a savings product from the first architecture sketch to launch day, helped car buyers check if they qualify for a loan without stepping into a branch, and led a framework upgrade that shut the door on some unwelcome security bugs.",
    tags: ["React Native", "Angular", "TypeScript", "Google Maps SDK"],
  },
  {
    start: "Jun 2021",
    end: "Apr 2022",
    role: "Associate Software Engineer",
    company: "Decagon",
    url: "https://decagonhq.com",
    summary:
      "Got the team hooked on code reviews and unit tests, which beat finding bugs in production. Led six engineers to ship a full-stack booking platform on time, and somehow walked away as the top-rated developer in the Android stack.",
    tags: ["Kotlin", "React Native", "Android"],
  },
  {
    start: "Nov 2021",
    end: "Feb 2022",
    role: "Android Developer (Contract)",
    company: "INITS Limited",
    url: "https://initsng.com",
    summary:
      "Hunted down the memory leaks behind a stubborn crash problem in background sync, then put the app on a strict ProGuard diet so it felt quicker on everyday phones.",
    tags: ["Kotlin", "Android", "ProGuard"],
  },
  {
    start: "Dec 2019",
    end: "Jun 2021",
    role: "Mobile Developer",
    company: "Liberta Leasing",
    url: "https://libertaleasing.com",
    summary:
      "Where it all started. Built loan booking from the first screen to the last, plus a fixed-term savings product that quietly grew people's money with interest.",
    tags: ["React Native", "JavaScript"],
  },
];
