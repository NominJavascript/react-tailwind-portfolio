import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
  {
    title: "Jana Partners",
    description:
      "An Australia-based firm providing accounting, career coaching, business support, and secure international money transfer services.",
    image: "/projects/jana-partner.jpg",
    tags: ["Systeme.io", "JavaScript", "HTML", "CSS"],
    link: "https://www.janapartners.com.au/",
    github: "#",
  },
  {
    title: "Clothing Nepal",
    description:
      "Manufacturer and wholesaler of fashion accessories, supplying high-quality clothing through e-commerce to both domestic and international markets.",
    image: "/projects/nepal.png",
    tags: ["Next.js", "React", "MySql", "Bootstrap"],
    link: "https://www.clothingnepal.com/",
    github: "https://github.com/ravikandel/ICT-729-Clothing-Nepal-",
  },
  {
    title: "Responsive Slider",
    description:
      "It’s a simple React + Vite demo site showing a responsive image/content slider component built with React and deployed on Netlify.",
    image: "/projects/slider.jpg",
    tags: ["React", "Vite", "HTML", "SCSS"],
    link: "https://react-vite-slider-responsive.netlify.app/",
    github: "https://github.com/NominJavascript/React-Vite-Slider",
  },
  {
    title: "Cupcake mini game",
    description:
      "A simple interactive web game where you smash cupcakes that pop up and score points, built as a programming exercise.",
    image: "/projects/cupcake.jpg",
    tags: ["Javascript", "HTML", "CSS"],
    link: "https://cupcake-smash.netlify.app/",
    github: "https://github.com/NominJavascript/cupcake-smash",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A showcase of my recent work, from practical web applications that
            solve real-world problems to simple, fun games.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        {/* <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div> */}
      </div>
    </section>
  );
};
