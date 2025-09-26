import { Code, Layers, MessageSquare, Smartphone, Database, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ServicesSection = () => {
  const services = [
    {
      icon: Code,
      title: "Développement Web",
      description: "Applications web modernes et performantes avec les dernières technologies",
      features: ["React, Angular, Vue.js", "API REST et GraphQL", "Progressive Web Apps"]
    },
    {
      icon: Layers,
      title: "Architecture Logicielle",
      description: "Conception d'architectures scalables et maintenables pour vos projets",
      features: ["Microservices", "Architecture Cloud", "Design Patterns"]
    },
    {
      icon: MessageSquare,
      title: "Conseil Stratégique",
      description: "Accompagnement dans votre transformation digitale et vos choix technologiques",
      features: ["Audit technique", "Stratégie digitale", "Formation équipes"]
    },
    {
      icon: Smartphone,
      title: "Applications Mobiles",
      description: "Développement d'applications mobiles natives et cross-platform",
      features: ["iOS & Android", "React Native", "Flutter"]
    },
    {
      icon: Database,
      title: "Solutions Backend",
      description: "APIs robustes et bases de données optimisées pour vos applications",
      features: [".NET Core", "Node.js", "Symfony"]
    },
    {
      icon: Shield,
      title: "Sécurité & DevOps",
      description: "Mise en place de bonnes pratiques de sécurité et d'automatisation",
      features: ["CI/CD", "Tests automatisés", "Monitoring"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Nos <span className="text-primary">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Une gamme complète de services pour accompagner votre transformation digitale, 
              de la conception à la mise en production.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="shadow-card border-0 hover:shadow-elegant transition-all duration-300 hover:scale-105 bg-card/80 backdrop-blur-sm"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="mt-20">
            <Card className="shadow-card border-0 bg-card/50">
              <CardContent className="p-8 sm:p-12">
                <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
                  Technologies Maîtrisées
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  {/* Frontend */}
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Code className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">Frontend</h4>
                    <p className="text-sm text-muted-foreground">
                      ReactJS, Angular, Vue.js
                    </p>
                  </div>

                  {/* Backend */}
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Database className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">Backend</h4>
                    <p className="text-sm text-muted-foreground">C# (.NET), Symfony</p>
                  </div>

                  {/* Architecture */}
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Layers className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">Architecture</h4>
                    <p className="text-sm text-muted-foreground">
                      Microservices, Cloud, API
                    </p>
                  </div>

                  {/* Mobile */}
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Smartphone className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">Mobile</h4>
                    <p className="text-sm text-muted-foreground">
                      iOS & Android, React Native, Flutter
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;