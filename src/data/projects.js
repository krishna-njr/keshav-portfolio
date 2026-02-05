import { SkillIconsExpressjsLight } from "@/components/icons/ExpressLight";
import { SkillIconsGithubLight } from "@/components/icons/GithubLight";
import { SkillIconsMongodb } from "@/components/icons/MongoDb";
import { SkillIconsNextjsLight } from "@/components/icons/NextjsLight";
import { SkillIconsNodejsLight } from "@/components/icons/NodejsLight";
import { SkillIconsPrisma } from "@/components/icons/Prisma";
import { SkillIconsReactLight } from "@/components/icons/ReactLight";
import { SkillIconsSupabaseLight } from "@/components/icons/SupabaseLight";
import { SkillIconsTailwindcssLight } from "@/components/icons/TailwindcssLight";

export const projects = [
  {
    id: 1,
    title: "Ai Note Taking App",
    img: "project-1.png",
    description: `AI Notes is a high-performance personal knowledge
                      management system built for speed and clarity. It combines
                      a minimalist, dark-mode interface with an integrated AI
                      layer, allowing users to not just store information, but
                      to generate, refine, and query their notes in real-time.`,
    links: {
      live: "http://nextjsainote.vercel.app",
      github: "http://github.com/krishna-njr",
    },
    techstacklogo: [
      SkillIconsNextjsLight,
      SkillIconsTailwindcssLight,
      SkillIconsPrisma,
      SkillIconsSupabaseLight,
      SkillIconsGithubLight,
    ],
  },
  {
    id: 2,
    title: "Job Hub: Apply & Interview",
    img: "project-2.png",
    description: `Our platform is a streamlined job marketplace that connects employers with talent. Recruiters can easily post openings and manage their hiring pipeline, while job seekers can build profiles and apply for roles with a single click. It simplifies the entire recruitment process into one efficient, user-friendly hub.`,
    links: {
      live: "",
      github: "http://github.com/krishna-njr",
    },
    techstacklogo: [
      SkillIconsReactLight,
      SkillIconsExpressjsLight,
      SkillIconsNodejsLight,
      SkillIconsMongodb,
      SkillIconsGithubLight,
    ],
  },
  {
    id: 3,
    title: "Chat Application",
    img: "project-3.png",
    description: `A real-time chat application built with React and Node.js, featuring user authentication, private and group messaging, and multimedia sharing capabilities. The app utilizes WebSocket technology to ensure instant message delivery and a seamless user experience across devices.`,
    links: {
      live: "",
      github: "http://github.com/krishna-njr",
    },
    techstacklogo: [
      SkillIconsReactLight,
      SkillIconsExpressjsLight,
      SkillIconsNodejsLight,
      SkillIconsMongodb,
      SkillIconsGithubLight,
    ],
  },
];
