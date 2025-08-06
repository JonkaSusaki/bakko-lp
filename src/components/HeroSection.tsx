import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Users, Star } from "lucide-react";
import heroMockup from "@/assets/hero-mockup.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-white/10 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-7xl font-bold text-bakko-dark">
                Bakko
              </h1>
              <p className="text-xl lg:text-2xl text-bakko-dark/80 font-medium">
                Descubra eventos incríveis happening perto de você
              </p>
              <p className="text-lg text-bakko-dark/70 max-w-md mx-auto lg:mx-0">
                Conecte-se com sua cidade através de um mapa interativo que mostra todos os eventos que estão rolando ao seu redor.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                <Calendar className="w-5 h-5" />
                Explorar Eventos
              </Button>
              <Button variant="cta" size="lg" className="text-lg px-8 py-6">
                Baixar App
              </Button>
            </div>

            {/* Quick stats */}
            <div className="flex justify-center lg:justify-start gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-bakko-dark">1,2k+</div>
                <div className="text-sm text-bakko-dark/70">Eventos ativos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-bakko-dark">850+</div>
                <div className="text-sm text-bakko-dark/70">Usuários</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-bakko-dark">4.8</div>
                <div className="text-sm text-bakko-dark/70 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  Avaliação
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - App Mockup */}
          <div className="relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <img 
                src={heroMockup} 
                alt="Bakko App Interface" 
                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
            </div>
            
            {/* Floating feature cards */}
            <div className="absolute -top-6 -right-6 bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-lg animate-float">
              <MapPin className="w-6 h-6 text-bakko-pink mb-2" />
              <div className="text-sm font-medium text-bakko-dark">Mapa Interativo</div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-lg animate-float" style={{ animationDelay: '3s' }}>
              <Users className="w-6 h-6 text-bakko-yellow mb-2" />
              <div className="text-sm font-medium text-bakko-dark">Eventos Próximos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-20 text-background">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="currentColor"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;