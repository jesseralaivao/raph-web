import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import teamImage from "@/assets/team.png"

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
    className="min-h-screen bg-hero-section flex items-center justify-center pt-16"
 style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${teamImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col justify-center min-h-[70vh]">
        <div className="max-w-3xl mx-auto">

          {/* Tagline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Solutions numériques sur mesure
            <br />
            <span className="text-accent-foreground">pour votre croissance</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto animate-fade-in">
            RAPHAWELL accompagne votre transformation digitale avec expertise et innovation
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