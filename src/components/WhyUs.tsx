import { Clock, Award, Users, HeadphonesIcon } from 'lucide-react';

export function WhyUs() {
  const reasons = [
    {
      icon: Clock,
      title: 'Disponibilidad 24/7',
      description: 'Servicio continuo todos los días del año. Siempre estamos presentes cuando nos necesitas.'
    },
    {
      icon: Award,
      title: 'Experiencia Comprobada',
      description: 'Años de trayectoria protegiendo a empresas y personas con resultados exitosos.'
    },
    {
      icon: Users,
      title: 'Personal Calificado',
      description: 'Equipo profesional certificado y en constante capacitación para brindar el mejor servicio.'
    },
    {
      icon: HeadphonesIcon,
      title: 'Atención Personalizada',
      description: 'Soluciones a medida adaptadas a las necesidades específicas de cada cliente.'
    }
  ];

  return (
    <section id="por-que-elegirnos" className="py-24 px-6 bg-gradient-to-b from-neutral-950 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">Por Qué Elegirnos</h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Nos distinguimos por nuestro compromiso absoluto con la seguridad y tranquilidad de nuestros clientes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div 
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-primary/5 rounded-lg transform group-hover:scale-105 transition-all duration-300"></div>
                <div className="relative p-6 border border-primary/30 rounded-lg backdrop-blur-sm h-full flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                  
                  <h3 className="text-xl mb-4 text-white">{reason.title}</h3>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {reason.description}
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