import { Code, Layers, Server, Globe, Palette, Briefcase } from "lucide-react";

const Services = () => {
  const handleServiceClick = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      icon: <Layers className="w-10 h-10" />,
      title: "Full-Stack Solutions",
      description: "End-to-end web application development with seamless integration of front-end and back-end technologies.",
      gradient: "from-primary to-secondary"
    },
    {
      icon: <Code className="w-10 h-10" />,
      title: "Front-End Development",
      description: "Creating responsive, interactive user interfaces using modern frameworks like React and cutting-edge CSS techniques.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Server className="w-10 h-10" />,
      title: "Back-End Development",
      description: "Building robust server-side applications and APIs with Spring Boot, ensuring scalability and performance.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Web Application Development",
      description: "Developing complete web applications from concept to deployment with focus on user experience and functionality.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "Website Design & Deployment",
      description: "Crafting beautiful, modern websites with attention to design details and smooth deployment processes.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Freelance & Project-Based Work",
      description: "Available for freelance projects and contract work, delivering quality solutions tailored to your needs.",
      gradient: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-float" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-[length:200%_200%] animate-gradient px-2 sm:px-4">
            Services
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full animate-pulse" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={handleServiceClick}
              className="bg-card/80 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 sm:hover:-translate-y-3 border border-border group animate-scale-in box-glow-hover cursor-pointer active:scale-[0.98]"
              style={{ animationDelay: `${index * 0.1}s` }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleServiceClick()}
            >
              <div className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-3 sm:mb-4 md:mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl mx-auto sm:mx-0`}>
                <div className="text-white [&>svg]:w-8 [&>svg]:h-8 sm:[&>svg]:w-10 sm:[&>svg]:h-10">
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 md:mb-4 text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 text-center sm:text-left">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm md:text-base text-center sm:text-left">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
