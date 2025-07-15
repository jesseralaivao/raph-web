import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 animate-fade-in">
            <img 
              src="/lovable-uploads/b109d47f-1ffa-432f-a09c-a106cb0b0292.png" 
              alt="RaphaWell"
              className="h-24 sm:h-32 w-auto mx-auto"
            />
          </div>

          {/* Tagline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Solutions numériques sur mesure
            <br />
            <span className="text-accent-foreground">pour votre croissance</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto animate-fade-in">
            RAPHAEWELL accompagne votre transformation digitale avec expertise et innovation
          </p>

          {/* CTA Button */}
          <div className="animate-fade-in">
            <Button
              size="lg"
              onClick={() => scrollToSection('services')}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-4 text-lg shadow-elegant hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Découvrir nos services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;