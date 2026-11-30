// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────
import skillmeet from "../assets/skillmeet.webp";
import reminderflow from "../assets/reminderflow.webp";
import skycast from "../assets/skycast.webp";
import homevista from "../assets/homevista.webp";
import photo from "../assets/ayush-photo.webp";

export const site = {
  url: "https://port-folio-three-khaki.vercel.app",
  name: "Ayush Kankale",
  firstName: "Ayush",
  initials: "AK",
  location: "Pune, India",
  email: "ayushkankale04@gmail.com",
  // Swap for "/Ayush_Kankale_Resume.pdf" after dropping the PDF into /public.
  resume:
    "https://drive.google.com/file/d/1XMCiODc_-zXRybKe7634mIgAu3t_7FCA/view?usp=sharing",
  photo,
  roles: ["MERN Developer", "Cloud Enthusiast", "GenAI Builder"],
  status: "Open to full-time roles",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/dev-code-create", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ayush-kankale", icon: "linkedin" },
  { label: "X / Twitter", href: "https://x.com/AyushKanka74608", icon: "twitter" },
  { label: "Instagram", href: "https://instagram.com/ayush_kankale", icon: "instagram" },
];

export const about = {
  heading: "Engineer by training, builder by habit.",
  body:
    "I'm a full-stack developer specialising in the MERN stack. I architect real-time systems, wire up third-party APIs and ship production-ready features in Agile teams. Lately I've been going deeper into cloud, DevOps and generative AI, because great products need all three.",
  stats: [
    { label: "Projects built", value: 7, suffix: "+" },
    { label: "Industry internships", value: 2 },
    { label: "SGPA", value: 8.75, decimals: 2 },
  ],
};

// Icons are keys into components/TechIcon.jsx
export const marquee = [
  "react", "nodejs", "express", "mongodb", "webrtc", "websockets",
  "electron", "sqlite", "aws", "nextjs", "tailwind", "mysql", "firebase", "git",
];

export const skillGroups = [
  { title: "Frontend", icon: "react", items: ["React.js", "Next.js", "Tailwind CSS", "Figma", "Responsive design"] },
  { title: "Backend", icon: "nodejs", items: ["Node.js", "Express.js", "WebSockets", "JWT auth", "REST API design"] },
  { title: "Databases", icon: "mongodb", items: ["MongoDB", "MySQL", "Firebase", "SQLite"] },
  { title: "Cloud & DevOps", icon: "aws", items: ["AWS EC2", "Vercel", "Netlify", "CI/CD", "Git & GitHub"] },
  { title: "Real-time & Desktop", icon: "electron", items: ["WebRTC", "Stream", "Socket.io", "Electron"] },
  { title: "Learning next", icon: "openai", items: ["Generative AI", "LLM APIs", "Prompt engineering", "Cloud architecture"] },
];

// image: null shows a designed placeholder. live/github: null hides that button.
export const projects = [
  {
    title: "SkillMeet",
    tagline: "Real-time interview platform",
    description: "Video interviews with a shared, live code editor in one room.",
    tech: ["Next.js", "Convex", "WebRTC", "Zustand"],
    image: skillmeet,
    live: "https://video-calling-interview-platform-with-code-editor.vercel.app",
    github: "https://github.com/dev-code-create/Video-Calling-Interview-Platform-with-Code-Editor",
  },
  {
    title: "Annapurna POS",
    tagline: "Electron desktop app for restaurants",
    description: "Point-of-sale for restaurant front desks: table bookings, orders, inventory and billing.",
    tech: ["Electron", "React", "SQLite"],
    image: null,
    live: null,
    github: null,
  },
  {
    title: "ReminderFlow",
    tagline: "Task manager with Google Calendar sync",
    description: "OAuth 2.0 calendar sync, WebSocket real-time updates and email reminders before deadlines.",
    tech: ["React", "Node.js", "MongoDB", "WebSockets"],
    image: reminderflow,
    live: "https://reminder-flow-eight.vercel.app",
    github: "https://github.com/dev-code-create/ReminderFlow",
  },
  {
    title: "Clinic Management System",
    tagline: "MERN app for clinics",
    description: "Digitises patient records, appointment scheduling and billing workflows.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: null,
    live: null,
    github: null,
  },
  {
    title: "SkyCast",
    tagline: "Weather forecasting app",
    description: "5-day forecasts through an Express proxy with server-side caching. 95+ Lighthouse performance.",
    tech: ["React", "Express", "OpenWeather API"],
    image: skycast,
    live: "https://weather-app-six-beta-88.vercel.app/",
    github: "https://github.com/dev-code-create/Weather-App",
  },
  {
    title: "Vehicle Document Tracker",
    tagline: "Expiry alerts over WhatsApp",
    description: "Tracks insurance, PUC and permit expiry dates and sends WhatsApp reminders before they lapse.",
    tech: ["Node.js", "MongoDB", "WhatsApp API"],
    image: null,
    live: null,
    github: null,
  },
  {
    title: "HomeVista",
    tagline: "Real-estate website",
    description: "A responsive property showcase, animated end to end.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    image: homevista,
    live: "https://real-estate-web-6rtk4302l-ayush-kankales-projects.vercel.app",
    github: "https://github.com/dev-code-create/Real-Estate-Web-App-",
  },
];

export const timeline = [
  {
    type: "work",
    title: "Web Development Intern",
    org: "CoreVibe Technology Pvt. Ltd.",
    place: "Pune",
    period: "Feb 2026 – May 2026",
    points: [
      "Built a Hospital Management System on the MERN stack: patient records, appointments and billing.",
      "Shipped a Hotel Management System as a Windows desktop app for bookings, inventory and billing.",
      "Developed and deployed the company website on AWS EC2 with Firebase for real-time data.",
    ],
  },
  {
    type: "education",
    title: "B.E. Computer Engineering",
    org: "Shri Chhatrapati Shivaji Maharaj College of Engineering",
    place: "Ahmednagar",
    period: "Graduated May 2026",
    points: ["Data structures, OOP, system design and real-time communication."],
  },
  {
    type: "work",
    title: "Software Development Intern",
    org: "Cloud InfoTech",
    place: "Pune",
    period: "Jan 2025 – Mar 2025",
    points: [
      "Improved load performance of client-facing React/Node apps by optimising rendering and API calls.",
      "Designed REST APIs connecting frontends to MongoDB and helped run CI/CD deploys on Vercel.",
      "Worked in Agile sprints: daily stand-ups, sprint planning and code reviews.",
    ],
  },
];
