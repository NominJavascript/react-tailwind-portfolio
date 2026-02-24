const experiences = [
  {
    period: "Jan 2025 — Present",
    role: "Frontend Developer & UI/UX Designer",
    company: "Freelancing",
    description:
      "Designing and developing responsive web applications and websites for business clients. Creating modern UI, improving user experience, and building scalable frontend solutions with React and custom styling.",
    technologies: [
      "Sydney",
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Express",
      "Jest",
    ],
    current: true,
  },

  {
    period: "Sep 2024 - Dec 2024",
    role: "UI/UX Designer Intern",
    company: "Mangotech Group Pty Ltd",
    description:
      "Designed user interfaces and interactive prototypes for web and mobile products. Created visual content, improved user experience, and supported website redesign and CMS integration.",
    technologies: [
      "Melbourne",
      "Figma",
      "Illustrator",
      "Photoshop",
      "Webflow",
      "Web3",
    ],
    current: false,
  },
  {
    period: "March 2023 - Nov 2024",
    role: "Master of Information Technology",
    company: "King's Own Institute (KOI)",
    description: "",
    technologies: ["Sydney"],
    current: false,
  },
  {
    period: "Oct 2018 - Dec 2020",
    role: "Frontend Developer",
    company: "Tab Solutions Ltd",
    description:
      "Developed cross-platform web applications and reusable UI components for SaaS products. Built responsive interfaces, performed testing and debugging, and collaborated with cross-functional teams in an agile environment.",
    technologies: [
      "Mongolia",
      "React",
      "TypeScript",
      "Redux",
      "Node.js",
      "Ant Design",
      "Bootstrap",
    ],
    current: false,
  },
  {
    period: "Jun 2017 - Aug 2018",
    role: "Testing Engineer Intern",
    company: "Khan Bank",
    description:
      "Performed usability testing across digital platforms, reported issues, and supported data preparation for system improvements. Worked with teams to enhance product quality and stability.",
    technologies: ["Mongolia", "SQL", "Oracle", "Testing", "Data Analysis"],
    current: false,
  },
  {
    period: "Sep 2016 - Jan 2019",
    role: "Bachelor of Management Information Systems",
    company: "University of Finance and Economic",
    description: "",
    technologies: ["Mongolia"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <div
          className="absolute w-1.5 h-1.5 rounded-full opacity-60"
          style={{
            backgroundColor: "#20B2A6",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `slow-drift ${
              15 + Math.random() * 20
            }s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className=" mb-16 justify-items-center">
          <h2
            className="my-auto text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experiences
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{
                  animationDelay: `${(idx + 1) * 150}ms`,
                  marginBottom: "auto",
                }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
