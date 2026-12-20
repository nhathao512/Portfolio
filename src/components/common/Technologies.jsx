import {
  FaAngular,
  FaDatabase,
  FaDocker,
  FaGit,
  FaHtml5,
  FaJava,
  FaJsSquare,
  FaLaravel,
  FaNodeJs,
  FaPhp,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiDart,
  SiDotnet,
  SiFastapi,
  SiFlutter,
  SiMongodb,
  SiNextdotjs,
  SiRedis,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";

export const Technologies = () => {
  const techStack = [
    { name: "Java", icon: FaJava },
    { name: "Spring Boot", icon: SiSpringboot },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "React", icon: FaReact },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Flutter", icon: SiFlutter },
    { name: "Dart", icon: SiDart },
    { name: "Python", icon: FaPython },
    { name: "FastAPI", icon: SiFastapi },
    { name: "Redis", icon: SiRedis },
    { name: "MySQL", icon: FaDatabase },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Docker", icon: FaDocker },
    { name: "Git", icon: FaGit },
    { name: "Node.js", icon: FaNodeJs },
    { name: "AngularJS", icon: FaAngular },
    { name: ".NET", icon: SiDotnet },
    { name: "Laravel", icon: FaLaravel },
    { name: "PHP", icon: FaPhp },
    { name: "JavaScript", icon: FaJsSquare },
    { name: "HTML5", icon: FaHtml5 },
  ];

  return (
    <div className="mt-8 overflow-hidden rounded-lg border border-white/10 bg-slate-950/40 p-5 shadow-xl shadow-slate-950/10">
      <h2 className="mb-4 text-xl font-bold text-cyan-300">Technologies</h2>
      <div className="flex w-max animate-marquee gap-10 pr-10 hover:[animation-play-state:paused]">
        {[...techStack, ...techStack].map((tech, index) => {
          const TechIcon = tech.icon;

          return (
            <div
              key={`${tech.name}-${index}`}
              className="flex min-w-20 flex-col items-center justify-center text-gray-300 transition-colors duration-300 hover:text-cyan-300"
            >
              <TechIcon className="mb-2 h-10 w-10 sm:h-12 sm:w-12" />
              <span className="text-sm">{tech.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
