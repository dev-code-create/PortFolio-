import {
  SiAmazonwebservices, SiElectron, SiExpress, SiFirebase, SiGit, SiGithub, SiInstagram,
  SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiOpenai, SiReact, SiSocketdotio,
  SiSqlite, SiTailwindcss, SiWebrtc, SiX,
} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

export const tech = {
  react: { label: "React", Icon: SiReact, color: "#61DAFB" },
  nodejs: { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  express: { label: "Express", Icon: SiExpress, color: "currentColor" },
  mongodb: { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  webrtc: { label: "WebRTC", Icon: SiWebrtc, color: "#3aa0ff" },
  websockets: { label: "WebSockets", Icon: SiSocketdotio, color: "currentColor" },
  electron: { label: "Electron", Icon: SiElectron, color: "#47848F" },
  sqlite: { label: "SQLite", Icon: SiSqlite, color: "#3c8fd0" },
  aws: { label: "AWS", Icon: SiAmazonwebservices, color: "#FF9900" },
  nextjs: { label: "Next.js", Icon: SiNextdotjs, color: "currentColor" },
  tailwind: { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  mysql: { label: "MySQL", Icon: SiMysql, color: "#4479A1" },
  firebase: { label: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
  git: { label: "Git", Icon: SiGit, color: "#F05032" },
  openai: { label: "OpenAI", Icon: SiOpenai, color: "currentColor" },
};

const social = { github: SiGithub, linkedin: FaLinkedinIn, twitter: SiX, instagram: SiInstagram };

export function TechIcon({ name, className = "", colored = true }) {
  const t = tech[name];
  if (!t) return null;
  const { Icon, color } = t;
  return <Icon aria-hidden className={className} style={colored ? { color } : undefined} />;
}

export function SocialIcon({ name, className = "" }) {
  const Icon = social[name];
  return Icon ? <Icon aria-hidden className={className} /> : null;
}
