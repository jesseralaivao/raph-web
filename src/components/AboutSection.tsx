import { Target, Users, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "Transformer les défis technologiques en opportunités de croissance pour nos clients"
    },
    {
      icon: Users,
      title: "Expertise",
      description: "Une équipe d'experts passionnés par l'innovation et l'excellence technique"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Des solutions créatives et sur mesure pour répondre aux besoins uniques de chaque projet"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              À propos de <span className="text-primary">RAPHAWELL</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Depuis notre création, RAPHAWELL s'est imposé comme un partenaire de confiance 
              dans le domaine de la technologie et du conseil. Nous combinons expertise technique 
              et vision stratégique pour accompagner nos clients dans leur transformation digitale.
            </p>
          </div>

          {/* Company Description */}
          <div className="mb-16">
            <Card className="shadow-card border-0 bg-card/50">
              <CardContent className="p-8 sm:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Notre Histoire
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      RAPHAWELL est née de la vision de créer un pont entre l'innovation 
                      technologique et les besoins réels des entreprises. Notre approche 
                      personnalisée nous permet de comprendre les enjeux spécifiques de 
                      chaque client et de proposer des solutions adaptées.
                    </p>
                    <p className="text-muted-foreground">
                      Avec une expertise reconnue dans le développement web, l'architecture 
                      logicielle et le conseil stratégique, nous accompagnons les entreprises 
                      de toutes tailles dans leur croissance numérique.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-foreground">+ de 50 projets</h4>
                      <p className="text-sm text-muted-foreground">réalisés avec succès</p>
                    </div>
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-foreground">5+ ans d'expérience</h4>
                      <p className="text-sm text-muted-foreground">dans le développement</p>
                    </div>
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-foreground">100% satisfaction</h4>
                      <p className="text-sm text-muted-foreground">de nos clients</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="shadow-card border-0 hover:shadow-elegant transition-all duration-300 hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;