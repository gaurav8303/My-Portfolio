import { Code2, Database, Wrench, Sparkles } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code2 className="w-10 h-10" />,
      title: "Programming Languages",
      skills: ["C", "C++", "Java", "JavaScript", "SQL"],
      gradient: "from-blue-500 to-blue-700"
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Frameworks & Libraries",
      skills: ["Spring Boot", "ReactJS"],
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      icon: <Database className="w-10 h-10" />,
      title: "Databases",
      skills: ["MySQL", "MongoDB"],
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      icon: <Code2 className="w-10 h-10" />,
      title: "Web Technologies",
      skills: ["HTML", "CSS"],
      gradient: "from-purple-600 to-blue-600"
    },
    {
      icon: <Wrench className="w-10 h-10" />,
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Windows"],
      gradient: "from-cyan-600 to-blue-500"
    }
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-gradient-to-b from-background via-muted/20 to-background">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-400/10 dark:bg-cyan-500/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-[150px] animate-float-delay" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 dark:from-blue-400 dark:via-cyan-300 dark:to-blue-500 bg-clip-text text-transparent px-4">
            Skills & Expertise
          </h2>
          <div className="w-24 sm:w-32 h-1.5 sm:h-2 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto mb-16 sm:mb-20 md:mb-24">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl hover:shadow-blue-500/30 transition-all duration-700 hover:-translate-y-4 border border-blue-200/30 dark:border-blue-500/20 group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-xl mx-auto sm:mx-0`}>
                <div className="text-white">
                  {category.icon}
                </div>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-black mb-4 sm:mb-6 text-foreground text-center sm:text-left">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-start">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-100/70 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-xs sm:text-sm font-bold hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 hover:text-white transition-all duration-500 cursor-default hover:scale-110 shadow-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className="max-w-6xl mx-auto animate-fade-in-up px-4" style={{ animationDelay: '0.4s' }}>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-center mb-10 sm:mb-14 md:mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Core Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
            {["Full-Stack Development", "Problem Solving", "Quick Learning", "Agile Collaboration", "User-Focused Design"].map((competency, index) => (
              <div
                key={index}
                className="px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 border-2 border-blue-300/50 dark:border-blue-500/30 rounded-xl sm:rounded-2xl text-foreground font-black text-sm sm:text-base md:text-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-600 hover:text-white hover:border-transparent transition-all duration-700 cursor-default hover:scale-110 hover:-translate-y-2 shadow-xl hover:shadow-blue-500/40 animate-fade-in-up text-center"
                style={{ animationDelay: `${0.5 + index * 0.1}s` }}
              >
                {competency}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
