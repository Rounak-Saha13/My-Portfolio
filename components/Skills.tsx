import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import * as Fa from "react-icons/fa";
import * as Si from "react-icons/si";

const ICONS = { ...Si, ...Fa } as unknown as Record<string, IconType | undefined>;

type Skill = { name: string; icon: string; color: string };

const GROUPS: { label: string; items: Skill[] }[] = [
  {
    label: "Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "Python", icon: "SiPython", color: "#4B8BBE" },
      { name: "Java", icon: "FaJava", color: "#ED8B00" },
      { name: "SQL", icon: "FaDatabase", color: "#38BDF8" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "React", icon: "SiReact", color: "#61DAFB" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#FFFFFF" },
      { name: "Vite", icon: "SiVite", color: "#A78BFA" },
      { name: "React Router", icon: "SiReactrouter", color: "#F43F5E" },
      { name: "Material UI", icon: "SiMui", color: "#007FFF" },
      { name: "Bootstrap", icon: "SiBootstrap", color: "#9B6BF2" },
      { name: "Styled Components", icon: "SiStyledcomponents", color: "#DB7093" },
      { name: "Recharts", icon: "FaChartBar", color: "#8884D8" },
      { name: "DnD Kit", icon: "FaArrowsAlt", color: "#C084FC" },
      { name: "Axios", icon: "SiAxios", color: "#7C5CF5" },
      { name: "HTML5 / CSS3", icon: "FaHtml5", color: "#E34F26" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#5FA04E" },
      { name: "Express.js", icon: "SiExpress", color: "#FFFFFF" },
      { name: "Flask", icon: "SiFlask", color: "#E5E7EB" },
      { name: "REST APIs", icon: "FaExchangeAlt", color: "#22D3EE" },
      { name: "JWT", icon: "SiJsonwebtokens", color: "#D63AFF" },
      { name: "Middleware", icon: "FaLayerGroup", color: "#F59E0B" },
      { name: "Mongoose", icon: "SiMongoose", color: "#E05252" },
      { name: "bcrypt", icon: "FaLock", color: "#2DD4BF" },
    ],
  },
  {
    label: "Data & cloud",
    items: [
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "MySQL", icon: "SiMysql", color: "#4EA3D8" },
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#5B8DEF" },
      { name: "DynamoDB", icon: "SiAmazondynamodb", color: "#6C7BFF" },
      { name: "Prisma", icon: "SiPrisma", color: "#7C8CF8" },
      { name: "AWS", icon: "FaAws", color: "#FF9900" },
      { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
      { name: "Vercel", icon: "SiVercel", color: "#FFFFFF" },
      { name: "Render", icon: "SiRender", color: "#46E3B7" },
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
    ],
  },
  {
    label: "AI integration",
    items: [
      { name: "Gemini AI", icon: "SiGooglegemini", color: "#8E75B2" },
      { name: "OpenAI API", icon: "SiOpenai", color: "#10A37F" },
      { name: "Pollinations AI", icon: "FaSeedling", color: "#F472B6" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="py-24" id="skills">
      <div className="mx-auto max-w-[1080px] px-7">
        <p className="mb-2.5 font-mono text-[0.82rem] text-cyan">Skills</p>
        <h2 className="mb-7 font-display text-[clamp(1.6rem,3.4vw,2.2rem)] font-semibold">
          What I build with
        </h2>
        {GROUPS.map((g) => (
          <div key={g.label} className="mb-7">
            <h4 className="mb-3 font-mono text-[0.85rem] text-muted">
              {g.label}
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {g.items.map(({ name, icon, color }) => {
                const Icon = ICONS[icon];
                if (!Icon) {
                  console.warn(`Missing icon "${icon}" for ${name}`);
                }
                const Shown = Icon ?? Fa.FaCube;
                return (
                  <span
                    key={name}
                    style={
                      {
                        "--c": color,
                        borderColor: `${color}55`,
                        backgroundColor: `${color}14`,
                      } as CSSProperties
                    }
                    className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-[0.83rem] text-[#D9D2EE] transition-all hover:-translate-y-0.5 hover:border-[var(--c)] hover:shadow-[0_10px_24px_-12px_var(--c)]"
                  >
                    <Shown
                      className="h-4 w-4 shrink-0"
                      style={{ color }}
                      aria-hidden="true"
                    />
                    {name}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}