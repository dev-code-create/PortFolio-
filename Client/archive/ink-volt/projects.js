import portfolioImage from "../assets/Portfolio.png";
import ReminderFlow from "../assets/ReminderFlow.png";
import SkyCast from "../assets/SkyCast.png";
import RealEstate from "../assets/Real-Estate.png";
import Interview from "../assets/Interview.png";

export const projects = [
  {
    id: 1,
    title: "SkillMeet",
    category: "Interview platform",
    description:
      "Technical interviews with real-time video calling and a shared code editor in one seamless room.",
    tech: ["Next.js", "Convex", "Zustand"],
    github:
      "https://github.com/dev-code-create/Video-Calling-Interview-Platform-with-Code-Editor",
    live: "https://video-calling-interview-platform-with-code-editor.vercel.app",
    image: Interview,
  },
  {
    id: 2,
    title: "ReminderFlow",
    category: "Productivity app",
    description:
      "A reminder and task platform that syncs with Google Calendar to keep people organised and productive.",
    tech: ["React", "Node.js", "Tailwind"],
    github: "https://github.com/dev-code-create/ReminderFlow",
    live: "https://reminder-flow-eight.vercel.app",
    image: ReminderFlow,
  },
  {
    id: 3,
    title: "SkyCast",
    category: "Weather platform",
    description:
      "Real-time, accurate weather updates and forecasts for any location worldwide.",
    tech: ["Next.js", "Node.js", "OpenWeather"],
    github: "https://github.com/dev-code-create/Weather-App",
    live: "https://weather-app-six-beta-88.vercel.app/",
    image: SkyCast,
  },
  {
    id: 4,
    title: "HomeVista",
    category: "Real estate",
    description:
      "A responsive real-estate site with a polished interface, animated end to end.",
    tech: ["React", "Framer Motion", "Tailwind"],
    github: "https://github.com/dev-code-create/Real-Estate-Web-App-",
    live: "https://real-estate-web-6rtk4302l-ayush-kankales-projects.vercel.app",
    image: RealEstate,
  },
  {
    id: 5,
    title: "Portfolio",
    category: "Personal site",
    description: "The site you're on: React, Three.js and a lot of motion.",
    tech: ["React", "Three.js", "Motion"],
    github: "https://github.com/dev-code-create/PortFolio-",
    live: "https://port-folio-three-khaki.vercel.app",
    image: portfolioImage,
  },
];

export const techStack = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "Three.js",
  "Python",
  "C++",
];

export const links = {
  email: "ayushkankale04@gmail.com",
  resume:
    "https://drive.google.com/file/d/1XMCiODc_-zXRybKe7634mIgAu3t_7FCA/view?usp=sharing",
  socials: [
    { label: "GitHub", href: "https://github.com/dev-code-create" },
    { label: "LinkedIn", href: "https://linkedin.com/in/ayush-kankale" },
    { label: "Instagram", href: "https://instagram.com/ayush_kankale" },
    { label: "X / Twitter", href: "https://x.com/AyushKanka74608" },
  ],
};
