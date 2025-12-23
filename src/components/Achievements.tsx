import React, { useState } from "react";
import { Trophy, Award, Medal, Crown } from "lucide-react";

interface Achievement {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
  gradient: string;
}

const Achievements: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const achievements: Achievement[] = [
    {
      icon: <Trophy className="w-10 h-10 text-white" />,
      title: "OCI AI Foundations",
      description:
        "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.",
      image: "https://i.postimg.cc/tCP7bcnW/Screenshot-2025-11-13-221836.png",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: <Award className="w-10 h-10 text-white" />,
      title: "SQL(Basics) Certification",
      description: "The bearer of this certificate has passed the HakerRank skill certification test.",
      image: "https://i.postimg.cc/y8HhCcxj/Screenshot-2025-11-13-222939.png",
      gradient: "from-blue-600 to-cyan-500",
    },
    {
      icon: <Medal className="w-10 h-10 text-white" />,
      title: "Cyber Job Simulation",
      description:
        "Completed practical task in Cyber security by Deloitte.",
      image: "https://i.postimg.cc/Lsjr6zBc/Screenshot-2025-11-13-223349.png",
      gradient: "from-purple-600 to-indigo-500",
    },
      {
      icon: <Medal className="w-10 h-10 text-white" />,
      title: "Java (Basic) Certification",
      description:
        "The bearer of this certificate has passed the HakerRank skill certification test",
      image: "https://i.postimg.cc/T3cxt6xb/Screenshot-2025-12-23-154407.png",
      gradient: "from-purple-600 to-indigo-500",
    },
  ];

  return (
    <section
      id="achievements"
      className="py-32 relative overflow-hidden bg-gradient-to-b from-background via-muted/20 to-background"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-purple-400/10 dark:bg-purple-500/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-[150px] animate-float-delay" />
      </div>

      {/* Container */}
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-500 dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 bg-clip-text text-transparent px-4">
            Achievements & Badges
          </h2>
          <div className="w-24 sm:w-32 h-1.5 sm:h-2 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="bg-white/70 dark:bg-card/70 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-purple-200/30 dark:border-purple-500/20 group hover:-translate-y-4 hover:shadow-purple-500/30 transition-all duration-700 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-xl mx-auto`}
              >
                {item.icon}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl sm:text-2xl font-black text-center mb-3 text-foreground">
                {item.title}
              </h3>
              <p className="text-center text-sm sm:text-base text-muted-foreground mb-6">
                {item.description}
              </p>

              {/* Certificate Image */}
              <div
                className="overflow-hidden rounded-xl shadow-lg cursor-pointer group-hover:scale-105 transition-transform duration-500"
                onClick={() => setSelectedImage(item.image)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-60 object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl mx-auto p-4">
              <img
                src={selectedImage}
                alt="Certificate Preview"
                className="rounded-2xl shadow-2xl border border-white/20 max-h-[80vh] object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white rounded-full px-3 py-1 font-bold text-lg transition-all duration-300"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Achievements;

