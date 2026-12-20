import { Award, Briefcase, GraduationCap, Heart } from "lucide-react";

export const About = () => {
  const timeline = [
    {
      title: "FPT IS Company Limited — Branch in HCMC",
      meta: "Aug 2026 - Nov 2026",
      subtitle: "Mobile Application Developer Intern",
      description:
        "Analyzed architecture and business workflows of B2B pharmaceutical Sales App and Visit App. Explored Laravel (PHP) MVC backend with MySQL and Composer, improved Role-Based Access Control (RBAC) across mobile apps, and debugged permission APIs using Postman and Flutter tools.",
      icon: Briefcase,
    },
    {
      title: "Texpo Technology Solution Company Limited",
      meta: "Jun 2025 - Aug 2025",
      subtitle: "Mobile & Web Developer Intern",
      description:
        "Built and maintained mobile features using Flutter (Dart) and customized ASP.NET WebForms modules (ASCX, JavaScript, C#). Improved legacy web UI behavior, integrated frontend-backend APIs, and collaborated using Git.",
      icon: Briefcase,
    },
    {
      title: "Ton Duc Thang University",
      meta: "Oct 2022 - Apr 2026",
      subtitle: "Bachelor of Software Engineering • GPA: 3.1/4.0",
      description:
        "Completed Software Engineering degree with strong foundations in full-stack web, mobile development, design patterns, and AI-assisted workflows.",
      icon: GraduationCap,
    },
  ];

  const honorsAndCerts = [
    {
      title: "Academic Achievement Scholarship",
      meta: "2025 - 2026",
      desc: "Excellent grade scholarship for the first semester at Ton Duc Thang University.",
    },
    {
      title: "Honor Roll of Academic & Training Achievements",
      meta: "2024 - 2025 & 2025 - 2026",
      desc: "Recognized on the first-semester honor roll for two consecutive academic years.",
    },
    {
      title: "English Certificate B2 (Aptis ESOL)",
      meta: "2023",
      desc: "Score: 157/200 — Effective communication and technical documentation reading.",
    },
  ];

  const interests = [
    {
      title: "AI & Machine Learning",
      desc: "Exploring how AI can make software more useful and adaptive.",
    },
    {
      title: "Open Source",
      desc: "Learning from real projects and improving through collaboration.",
    },
    {
      title: "Cloud Computing",
      desc: "Deploying scalable apps with cloud-friendly architecture.",
    },
    {
      title: "UI/UX Design",
      desc: "Creating interfaces that are clear, responsive, and pleasant to use.",
    },
  ];

  return (
    <div className="space-y-5 lg:space-y-8">
      <section className="scroll-reveal rounded-lg border border-white/10 bg-slate-900/65 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
        <h1 className="mb-5 text-3xl font-bold text-cyan-300 sm:text-4xl">About Me</h1>
        <p className="max-w-4xl text-base leading-relaxed text-gray-300 sm:text-lg">
          I am a recent{" "}
          <span className="font-semibold text-cyan-200">Software Engineering graduate</span> from{" "}
          <span className="font-semibold text-cyan-200">Ton Duc Thang University</span> (GPA:
          3.1/4.0) with hands-on internship experience at{" "}
          <span className="font-semibold text-cyan-200">FPT IS</span> and{" "}
          <span className="font-semibold text-cyan-200">Texpo Technology Solution</span>. I am eager
          to grow as a <span className="font-semibold text-cyan-200">Software Engineer</span>,
          leveraging full-stack web, mobile, and{" "}
          <span className="font-semibold text-cyan-200">AI</span> workflows to build high-quality,
          innovative products.
        </p>
      </section>

      <section className="scroll-reveal rounded-lg border border-white/10 bg-slate-900/65 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
        <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-cyan-300">
          <GraduationCap size={26} />
          Education & Experience
        </h2>

        <div className="space-y-5">
          {timeline.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="relative border-l border-cyan-300/25 pl-6 sm:pl-8">
                <div className="absolute -left-2 top-1 flex h-4 w-4 rounded-full border border-cyan-200 bg-cyan-400" />
                <div className="rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10 sm:p-5">
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <h3 className="flex items-center gap-2 text-xl font-semibold text-white">
                      <Icon size={20} className="text-cyan-300" />
                      {item.title}
                    </h3>
                    <span className="w-fit rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-gray-300">
                      {item.meta}
                    </span>
                  </div>
                  <p className="mb-1 font-medium text-cyan-100">{item.subtitle}</p>
                  <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="scroll-reveal rounded-lg border border-white/10 bg-slate-900/65 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
        <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-cyan-300">
          <Award size={26} />
          Honors & Certifications
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {honorsAndCerts.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
            >
              <span className="mb-2 inline-block rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-0.5 text-xs font-medium text-cyan-200">
                {item.meta}
              </span>
              <h3 className="mb-2 text-base font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="scroll-reveal rounded-lg border border-white/10 bg-slate-900/65 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
        <h2 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-cyan-300">
          <Heart size={26} />
          Interests & Passions
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {interests.map((interest) => (
            <div
              key={interest.title}
              className="rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
            >
              <h3 className="mb-2 text-lg font-semibold text-white">{interest.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{interest.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
