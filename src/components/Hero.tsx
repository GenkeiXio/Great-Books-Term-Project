import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
      <div className="absolute inset-0 bg-cultural-pattern opacity-10"></div>
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="mb-6 inline-block">
            <span className="text-sm font-sans font-semibold tracking-widest uppercase text-primary-foreground/80">
              Filipino Literature
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary-foreground font-sans">
            The God Stealer
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-primary-foreground/90 font-serif italic">
            by F. Sionil Jose
          </p>
          <p className="text-lg md:text-xl mb-12 text-primary-foreground/80 max-w-2xl mx-auto font-serif leading-relaxed">
            A profound exploration of cultural identity, colonialism, and the struggle between 
            tradition and modernity in post-colonial Philippines
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('characters')}
              size="lg"
              className="bg-card text-card-foreground hover:bg-card/90 shadow-lg transition-all duration-300 hover:scale-105"
            >
              Explore Characters
            </Button>
            <Button 
              onClick={() => scrollToSection('themes')}
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary shadow-lg transition-all duration-300 hover:scale-105"
            >
              Discover Themes
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};
