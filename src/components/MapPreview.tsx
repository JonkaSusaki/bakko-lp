import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, Users, Heart } from "lucide-react";

const MapPreview = () => {
  const mockEvents = [
    {
      id: 1,
      title: "Festival de Música Eletrônica",
      location: "Parque Ibirapuera",
      time: "19:00",
      date: "Hoje",
      attendees: 234,
      category: "Música",
      distance: "800m",
      color: "bg-bakko-pink"
    },
    {
      id: 2,
      title: "Feira Gastronômica",
      location: "Vila Madalena",
      time: "12:00",
      date: "Amanhã",
      attendees: 89,
      category: "Gastronomia",
      distance: "1.2km",
      color: "bg-bakko-yellow"
    },
    {
      id: 3,
      title: "Stand-up Comedy",
      location: "Teatro Municipal",
      time: "21:30",
      date: "Sábado",
      attendees: 156,
      category: "Comédia",
      distance: "2.1km",
      color: "bg-secondary"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Veja como funciona na prática
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma prévia da interface principal do Bakko: mapa interativo com eventos e lista detalhada.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Map Container */}
          <Card className="p-8 mb-8 animate-slide-up">
            <div className="relative">
              {/* Mock Map */}
              <div className="bg-gradient-to-br from-bakko-light to-white rounded-2xl p-8 h-96 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" viewBox="0 0 400 300">
                    <path d="M50,50 Q200,25 350,50 T350,250 Q200,275 50,250 T50,50" fill="none" stroke="currentColor" strokeWidth="2"/>
                    <path d="M100,100 Q250,75 300,150 T200,200" fill="none" stroke="currentColor" strokeWidth="1"/>
                  </svg>
                </div>
                
                {/* Event Pins */}
                <div className="absolute top-20 left-32 group cursor-pointer">
                  <div className="w-12 h-12 bg-bakko-pink rounded-full shadow-lg flex items-center justify-center animate-pulse-glow hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-bakko-pink">
                    3
                  </div>
                </div>

                <div className="absolute top-40 right-24 group cursor-pointer">
                  <div className="w-12 h-12 bg-bakko-yellow rounded-full shadow-lg flex items-center justify-center animate-pulse-glow hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-bakko-dark" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-bakko-yellow">
                    1
                  </div>
                </div>

                <div className="absolute bottom-24 left-48 group cursor-pointer">
                  <div className="w-12 h-12 bg-secondary rounded-full shadow-lg flex items-center justify-center animate-pulse-glow hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-secondary">
                    2
                  </div>
                </div>

                {/* User location */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-blue-500/30 rounded-full animate-ping"></div>
                </div>

                {/* Map Controls */}
                <div className="absolute top-4 right-4 space-y-2">
                  <Button variant="map" size="icon">
                    <MapPin className="w-4 h-4" />
                  </Button>
                  <Button variant="map" size="icon">
                    <Users className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Events List */}
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-2xl font-bold text-foreground mb-6">Eventos próximos a você</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {mockEvents.map((event, index) => (
                <Card key={event.id} className="group hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-3 h-3 rounded-full ${event.color}`}></div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {event.title}
                    </h4>
                    
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                        <Badge variant="secondary" className="ml-auto text-xs">
                          {event.distance}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                        <Clock className="w-4 h-4 ml-2" />
                        <span>{event.time}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{event.attendees} pessoas confirmadas</span>
                      </div>
                    </div>
                    
                    <Badge variant="outline" className="mt-4">
                      {event.category}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapPreview;