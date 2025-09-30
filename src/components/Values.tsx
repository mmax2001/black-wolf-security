import { Shield, Heart, Scale, Eye, Sparkles, Handshake } from 'lucide-react';

export function Values() {
  const values = [
    {
      icon: Shield,
      title: 'Compromiso',
      description: 'Dedicación absoluta a la protección y bienestar de nuestros clientes.'
    },
    {
      icon: Heart,
      title: 'Integridad',
      description: 'Actuamos con honestidad y transparencia en cada una de nuestras acciones.'
    },
    {
      icon: Scale,
      title: 'Profesionalismo',
      description: 'Excelencia y ética en cada servicio que brindamos.'
    },
    {
      icon: Eye,
      title: 'Confidencialidad',
      description: 'Máxima discreción y respeto por la privacidad de nuestros clientes.'
    },
    {
      icon: Sparkles,
      title: 'Innovación',
      description: 'Implementación de tecnología de vanguardia y métodos actualizados.'
    },
    {
      icon: Handshake,
      title: 'Confianza',
      description: 'Construimos relaciones sólidas basadas en la confiabilidad y respeto mutuo.'
    }
  ];

  return (
    <section id="valores" className="py-24 px-6 bg-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">Nuestros Valores</h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Los principios que guían cada una de nuestras acciones y decisiones
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div 
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative p-8 border border-primary/30 rounded-lg backdrop-blur-sm h-full hover:border-primary/50 transition-colors">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-2xl text-white pt-2">{value.title}</h3>
                  </div>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}