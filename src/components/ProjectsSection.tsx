import { ExternalLink, Calendar, Users, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ProjectsSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      client: "TechCorp Industries",
      description: "Plateforme e-commerce complète avec gestion multi-vendeurs et analytics avancés",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
      duration: "8 mois",
      team: "6 développeurs",
      results: ["250% d'augmentation des ventes", "Temps de chargement réduit de 60%", "Interface mobile optimisée"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
    },
    {
      title: "Application de Gestion RH",
      client: "HR Solutions Ltd",
      description: "Système complet de gestion des ressources humaines avec workflows automatisés",
      technologies: ["Angular", "C# .NET", "SQL Server", "Azure"],
      duration: "12 mois",
      team: "8 développeurs",
      results: ["Réduction de 70% du temps de traitement", "Interface intuitive adoptée par 500+ utilisateurs", "Intégration complète avec systèmes existants"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop"
    },
    {
      title: "Dashboard Analytics IoT",
      client: "SmartData Corp",
      description: "Dashboard en temps réel pour la visualisation de données IoT avec alertes intelligentes",
      technologies: ["Vue.js", "Python", "InfluxDB", "Docker"],
      duration: "6 mois",
      team: "4 développeurs",
      results: ["Traitement de 1M+ points de données/jour", "Alertes temps réel", "Tableau de bord personnalisable"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
    },
    {
      title: "API Gateway Bancaire",
      client: "SecureBank",
      description: "Passerelle API sécurisée pour services bancaires avec authentification multi-facteurs",
      technologies: ["Symfony", "Redis", "PostgreSQL", "Kubernetes"],
      duration: "10 mois",
      team: "5 développeurs",
      results: ["99.9% de disponibilité", "Sécurité renforcée", "Performance optimisée"],
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Nos <span className="text-primary">Projets</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez quelques-uns de nos projets les plus réussis et l'impact 
              qu'ils ont eu sur la croissance de nos clients.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="shadow-card border-0 hover:shadow-elegant transition-all duration-300 hover:scale-105 overflow-hidden bg-card/80 backdrop-blur-sm"
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-primary"></div>
                
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <Button variant="ghost" size="sm" className="p-2">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <p className="text-sm text-primary font-medium mb-2">{project.client}</p>
                  <p className="text-muted-foreground mb-6">{project.description}</p>
                  
                  {/* Project Details */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 text-primary mr-2" />
                      <span className="text-muted-foreground">{project.duration}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Users className="h-4 w-4 text-primary mr-2" />
                      <span className="text-muted-foreground">{project.team}</span>
                    </div>
                  </div>
                  
                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex items-center mb-2">
                      <Code className="h-4 w-4 text-primary mr-2" />
                      <span className="text-sm font-medium text-foreground">Technologies:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Results */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-3">Résultats:</h4>
                    <div className="space-y-2">
                      {project.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-start text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2"></div>
                          <span className="text-muted-foreground">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="shadow-card border-0 bg-primary/5">
              <CardContent className="p-8 sm:p-12">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Prêt à démarrer votre projet ?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Partagez-nous votre vision et laissez notre équipe transformer 
                  vos idées en solutions innovantes et performantes.
                </p>
                <Button 
                  size="lg"
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-primary hover:bg-primary/90"
                >
                  Discuter de votre projet
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;