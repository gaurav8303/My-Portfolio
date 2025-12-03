import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-[#87CEEB] via-[#4A90E2] to-background dark:from-[#2C5F7F] dark:via-[#1A3A52] dark:to-background">
      {/* Animated Sky Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
        {/* Floating orbs */}
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-white/10 dark:bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 right-1/4 w-80 h-80 bg-blue-200/20 dark:bg-secondary/10 rounded-full blur-3xl animate-float-delay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-100/15 dark:bg-accent/10 rounded-full blur-[100px] animate-float-slow" />
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          {/* Profile Image with Glow - Planet-like */}
          <div className="mb-16 flex justify-center animate-scale-in">
            <div className="relative group">
              {/* Outer glow ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-700 animate-glow-pulse" />
              {/* Rotating ring */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-400/30 via-transparent to-blue-500/30 rounded-full opacity-50 group-hover:opacity-80 animate-spin-slow" />
              <img
                src={profileImage}
                alt="Gaurav Verma"
                className="w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-white/20 dark:border-blue-400/30 shadow-2xl relative z-10 hover:scale-110 transition-all duration-700"
                style={{ boxShadow: '0 0 80px rgba(66, 153, 225, 0.5), 0 0 120px rgba(79, 209, 197, 0.3)' }}
              />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-[10rem] font-black mb-6 sm:mb-8 md:mb-10 tracking-tight animate-fade-in">
            <span className="inline-block bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 dark:from-blue-400 dark:via-cyan-300 dark:to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">
              HI, I'M
            </span>
            <br />
            <span className="inline-block bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-700 dark:from-cyan-300 dark:via-blue-400 dark:to-cyan-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">
              GAURAV
            </span>
          </h1>
          
          <div className="relative inline-block mb-6 sm:mb-8 md:mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground tracking-wide uppercase px-4">
              Full-Stack Developer
            </p>
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />
          </div>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground/80 dark:text-foreground/90 mb-12 sm:mb-14 md:mb-16 max-w-3xl mx-auto font-light leading-relaxed animate-fade-in-up px-4" style={{ animationDelay: '0.4s' }}>
            Building dynamic, user-focused web applications from concept to deployment
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center animate-fade-in-up px-4" style={{ animationDelay: '0.6s' }}>
            <Button 
              size="lg" 
              className="group bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold px-8 sm:px-10 py-4 sm:py-6 text-base sm:text-lg rounded-full shadow-2xl hover:shadow-blue-500/50 hover:scale-110 transition-all duration-500 w-full sm:w-auto"
              onClick={() => scrollToSection("portfolio")}
            >
              <span className="relative z-10">View My Work</span>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="px-8 sm:px-10 py-4 sm:py-6 text-base sm:text-lg rounded-full border-2 border-blue-500/50 hover:border-blue-500 hover:bg-blue-500/10 hover:scale-110 transition-all duration-500 font-bold w-full sm:w-auto"
            >
              Contact Me
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-28 animate-bounce-subtle">
            <ArrowDown className="w-12 h-12 mx-auto text-blue-500 dark:text-cyan-400" style={{ filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.7))' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
