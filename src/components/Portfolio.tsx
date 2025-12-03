import { ExternalLink, Github, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGithubRepos } from "@/hooks/useGithubRepos";

const Portfolio = () => {
  const { repos, loading, error } = useGithubRepos("gaurav8303");

  const getGradientClass = (index: number) => {
    const gradients = [
      "from-primary to-secondary",
      "from-blue-500 to-cyan-500",
      "from-green-500 to-emerald-500",
      "from-purple-500 to-pink-500",
      "from-orange-500 to-red-500",
      "from-indigo-500 to-blue-500"
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-float-delay" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 sm:mb-14 md:mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-[length:200%_200%] animate-gradient px-4">
            Portfolio
          </h2>
          <div className="w-20 sm:w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full animate-pulse" />
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Loading projects from GitHub...</span>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-destructive mb-2">Failed to load GitHub repositories</p>
            <p className="text-muted-foreground text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No repositories found</p>
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {repos.map((repo, index) => (
              <div
                key={repo.id}
                className="bg-card/80 backdrop-blur-sm rounded-xl sm:rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-border group animate-scale-in box-glow-hover"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Project Header with Gradient */}
                <div className={`h-2 sm:h-3 w-full bg-gradient-to-r ${getGradientClass(index)} animate-gradient bg-[length:200%_200%]`} />
                
                <div className="p-6 sm:p-8">
                  {repo.stargazers_count > 0 && (
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-primary to-secondary text-white text-xs sm:text-sm font-bold rounded-full mb-3 sm:mb-4 shadow-lg">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                      {repo.stargazers_count} {repo.stargazers_count === 1 ? 'Star' : 'Stars'}
                    </div>
                  )}
                  
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {repo.name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </h3>
                  
                  {/* Security: Safely render user content with text node only */}
                  <p className="text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base min-h-[60px]">
                    {repo.description ? String(repo.description).substring(0, 200) : 'No description available for this project.'}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6 sm:mb-8">
                    <h4 className="text-xs sm:text-sm font-bold text-foreground mb-2 sm:mb-3 uppercase tracking-wider">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {repo.language && (
                        <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-muted/50 text-muted-foreground rounded-lg text-xs sm:text-sm font-semibold hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 hover:scale-110">
                          {String(repo.language).substring(0, 30)}
                        </span>
                      )}
                      {/* Security: Limit and sanitize topic display */}
                      {repo.topics.slice(0, 5).map((topic, topicIndex) => (
                        <span
                          key={topicIndex}
                          className="px-3 sm:px-4 py-1.5 sm:py-2 bg-muted/50 text-muted-foreground rounded-lg text-xs sm:text-sm font-semibold hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 hover:scale-110"
                        >
                          {String(topic).substring(0, 20)}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    {repo.homepage && (
                      <Button 
                        variant="default" 
                        size="default" 
                        className="gap-2 flex-1 hover:scale-105 transition-all duration-300 box-glow text-sm sm:text-base"
                        onClick={() => window.open(repo.homepage!, '_blank', 'noopener,noreferrer')}
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Project
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="default" 
                      className="gap-2 flex-1 hover:scale-105 transition-all duration-300 border-2 border-primary/30 hover:border-primary hover:bg-primary/10 text-sm sm:text-base"
                      onClick={() => window.open(repo.html_url, '_blank', 'noopener,noreferrer')}
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
