import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, List, Bell, Filter, Share2, Navigation } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Mapa Interativo",
      description: "Visualize todos os eventos em um mapa dinâmico com pins coloridos. Explore sua cidade de uma forma totalmente nova.",
      color: "text-bakko-yellow"
    },
    {
      icon: <List className="w-8 h-8" />,
      title: "Lista Detalhada",
      description: "Veja informações completas dos eventos em uma lista horizontal intuitiva abaixo do mapa.",
      color: "text-bakko-pink"
    },
    {
      icon: <Navigation className="w-8 h-8" />,
      title: "Eventos Próximos",
      description: "Descubra automaticamente eventos que estão acontecendo na sua região com base na sua localização.",
      color: "text-bakko-yellow"
    },
    {
      icon: <Filter className="w-8 h-8" />,
      title: "Filtros Inteligentes",
      description: "Filtre por tipo de evento, horário, distância e muito mais para encontrar exatamente o que procura.",
      color: "text-bakko-pink"
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: "Notificações",
      description: "Receba alertas sobre eventos interessantes próximos a você ou sobre eventos que você favoritou.",
      color: "text-bakko-yellow"
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: "Compartilhar",
      description: "Compartilhe eventos legais com seus amigos e crie memórias incríveis juntos.",
      color: "text-bakko-pink"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Funcionalidades que fazem a diferença
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            O Bakko foi pensado para ser simples, intuitivo e eficiente. Descubra como nosso app pode transformar a forma como você encontra eventos.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg transition-all duration-300 hover:scale-105 border-2 hover:border-primary/20 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-primary mb-6 group-hover:animate-pulse-glow transition-all duration-300 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center animate-slide-up">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              Ver Demo Interativa
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              Saiba Mais
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;