import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Github, href: "#", label: "GitHub" }
  ];

  const quickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Produits", href: "#products" },
    { label: "Nos Projets", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="mb-6">
                <img 
                  src="/lovable-uploads/b109d47f-1ffa-432f-a09c-a106cb0b0292.png" 
                  alt="RaphaWell"
                  className="h-8 w-auto filter brightness-0 invert"
                />
              </div>
              <p className="text-background/80 mb-6 max-w-md">
                RAPHAEWELL accompagne votre transformation digitale avec expertise et innovation. 
                Solutions numériques sur mesure pour votre croissance.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-background/80">
                  <Mail className="h-4 w-4 mr-3" />
                  <span>contact@raphaewell.com</span>
                </div>
                <div className="flex items-center text-background/80">
                  <Phone className="h-4 w-4 mr-3" />
                  <span>+33 1 23 45 67 89</span>
                </div>
                <div className="flex items-start text-background/80">
                  <MapPin className="h-4 w-4 mr-3 mt-1" />
                  <span>123 Avenue de l'Innovation, 75001 Paris, France</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-background mb-4">Navigation</h3>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-background/80 hover:text-background transition-colors duration-200"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-semibold text-background mb-4">Suivez-nous</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors duration-200"
                  >
                    <social.icon className="h-5 w-5 text-background" />
                  </a>
                ))}
              </div>
              
              {/* Technologies */}
              <div className="mt-6">
                <h4 className="text-sm font-medium text-background mb-2">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {["React", "Symfony", "C# .NET"].map((tech, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-background/10 text-background text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-background/20 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-background/60 text-sm">
                © {currentYear} RAPHAEWELL. Tous droits réservés.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                  Mentions légales
                </a>
                <a href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                  Politique de confidentialité
                </a>
                <a href="#" className="text-background/60 hover:text-background text-sm transition-colors">
                  CGV
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;