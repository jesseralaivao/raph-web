import { Package, Zap, Globe, Settings } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ProductsSection = () => {
  const products = [
    {
      icon: Globe,
      title: "RaphaWeb Framework",
      description: "Framework web personnalisé optimisé pour les applications d'entreprise",
      features: ["Performance optimisée", "Sécurité renforcée", "Scalabilité automatique"],
      status: "Disponible",
      version: "v2.1"
    },
    {
      icon: Package,
      title: "RaphaCloud Platform",
      description: "Plateforme cloud complète pour le déploiement et la gestion d'applications",
      features: ["Déploiement automatisé", "Monitoring en temps réel", "Backup automatique"],
      status: "En développement",
      version: "v1.0 Beta"
    },
    {
      icon: Zap,
      title: "RaphaAPI Gateway",
      description: "Passerelle API intelligente avec gestion avancée du trafic",
      features: ["Rate limiting", "Load balancing", "Authentification centralisée"],
      status: "Disponible",
      version: "v1.5"
    },
    {
      icon: Settings,
      title: "RaphaDevTools",
      description: "Suite d'outils de développement pour améliorer la productivité",
      features: ["Code generation", "Testing automation", "Performance analysis"],
      status: "Bientôt disponible",
      version: "v1.0"
    }
  ];

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Nos <span className="text-primary">Produits</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des solutions logicielles innovantes développées par notre équipe pour 
              répondre aux besoins spécifiques du marché.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <Card 
                key={index} 
                className="shadow-card border-0 hover:shadow-elegant transition-all duration-300 hover:scale-105"
              >
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <product.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        product.status === 'Disponible' 
                          ? 'bg-green-100 text-green-800' 
                          : product.status === 'En développement'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {product.status}
                      </span>
                      <p className="text-sm text-muted-foreground mt-1">{product.version}</p>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {product.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    {product.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant={product.status === 'Disponible' ? 'default' : 'outline'}
                    className="w-full"
                    disabled={product.status === 'Bientôt disponible'}
                  >
                    {product.status === 'Disponible' 
                      ? 'En savoir plus' 
                      : product.status === 'En développement'
                      ? 'Accès Beta'
                      : 'Bientôt disponible'
                    }
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="shadow-card border-0 bg-primary/5">
              <CardContent className="p-8 sm:p-12">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Intéressé par nos produits ?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Contactez notre équipe pour découvrir comment nos solutions peuvent 
                  s'adapter à vos besoins spécifiques et accélérer vos projets.
                </p>
                <Button 
                  size="lg"
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-primary hover:bg-primary/90"
                >
                  Nous contacter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;