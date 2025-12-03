import { GraduationCap, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-[150px] animate-float-slow" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-400/10 dark:bg-cyan-500/10 rounded-full blur-[150px] animate-float-delay" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 md:mb-20 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 dark:from-blue-400 dark:via-cyan-300 dark:to-blue-500 bg-clip-text text-transparent px-4">
              About Me
            </h2>
            <div className="w-24 sm:w-32 h-1.5 sm:h-2 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 mx-auto rounded-full" />
          </div>

          <div className="mb-16 sm:mb-20 md:mb-24 animate-fade-in-up">
            <div className="bg-white/60 dark:bg-card/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-blue-200/30 dark:border-blue-500/20 shadow-2xl hover:shadow-blue-500/20 transition-all duration-500">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="mt-1 hidden sm:block">
                  <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-blue-500 dark:text-cyan-400" />
                </div>
                <p className="text-foreground text-base sm:text-lg md:text-xl leading-relaxed">
                 I'm a dedicated <span className="font-bold text-blue-600 dark:text-cyan-400">Full-Stack Developer</span> passionate about building efficient and user-friendly web applications. With experience in both front-end and back-end technologies, I enjoy turning complex ideas into simple, functional solutions. I focus on clean code, practical design, and creating seamless experiences for users.
                </p>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-8 sm:mb-12 md:mb-14 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-foreground px-4">
              <GraduationCap className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 dark:text-cyan-400" />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Education
              </span>
            </h3>

            <div className="space-y-6 sm:space-y-8">
              {/* MCA */}
              <div className="bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl hover:shadow-blue-500/30 transition-all duration-700 border border-blue-200/40 dark:border-blue-500/30 group hover:-translate-y-2 animate-slide-in-left">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6">
                  <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    Master of Computer Application (MCA)
                  </h4>
                  <span className="text-xs sm:text-sm text-white dark:text-foreground font-bold px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-500 dark:to-cyan-500 rounded-full mt-3 md:mt-0 shadow-lg whitespace-nowrap">
                    September 2024 - 26
                  </span>
                </div>
                <p className="text-blue-700 dark:text-cyan-400 font-bold mb-3 sm:mb-4 text-base sm:text-lg">
                  Institute of Professional Studies-Academy • Indore, India
                </p>
                <p className="text-foreground/80 leading-relaxed text-sm sm:text-base md:text-lg">
                  Advanced coursework in programming languages, web development frameworks, database systems, 
                  and software engineering principles.
                </p>
              </div>

              {/* B.Sc. */}
              <div className="bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl hover:shadow-cyan-500/30 transition-all duration-700 border border-cyan-200/40 dark:border-cyan-500/30 group hover:-translate-y-2 animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6">
                  <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                    Bachelor of Science (BSc)
                  </h4>
                  <span className="text-xs sm:text-sm text-white dark:text-foreground font-bold px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-500 dark:to-blue-500 rounded-full mt-3 md:mt-0 shadow-lg whitespace-nowrap">
                    August 2021 - July 2024
                  </span>
                </div>
                <p className="text-cyan-700 dark:text-cyan-300 font-bold mb-3 sm:mb-4 text-base sm:text-lg">
                  Govt. Madhav Science College • Ujjain, India
                </p>
                <p className="text-foreground/80 leading-relaxed text-sm sm:text-base md:text-lg">
                  Strong foundation in computer science fundamentals, mathematics, and analytical thinking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
