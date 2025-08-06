import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, Smartphone, Heart } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-secondary relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-white/5 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA */}
          <div className="mb-16 animate-slide-up">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-8 animate-pulse-glow">
              <Heart className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Pronto para descobrir sua cidade?
            </h2>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Baixe o Bakko agora e nunca mais perca um evento legal na sua região. 
              Conecte-se com pessoas incríveis e viva experiências únicas!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6 bg-white text-bakko-dark hover:bg-white/90">
                <Download className="w-5 h-5" />
                Baixar para iOS
              </Button>
              <Button variant="hero" size="lg" className="text-lg px-8 py-6 bg-white text-bakko-dark hover:bg-white/90">
                <Download className="w-5 h-5" />
                Baixar para Android
              </Button>
            </div>

            <p className="text-white/70 text-sm">
              Gratuito • Sem anúncios • Disponível em português
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Smartphone className="w-8 h-8 text-white mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">100%</div>
                <div className="text-white/80">Interface Mobile-First</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Heart className="w-8 h-8 text-white mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">4.8★</div>
                <div className="text-white/80">Avaliação dos Usuários</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <Download className="w-8 h-8 text-white mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">10k+</div>
                <div className="text-white/80">Downloads</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;