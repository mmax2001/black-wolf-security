import { Building2, Home, Users, Camera, Car, ShieldCheck } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Building2,
      title: 'Seguridad Empresarial',
      description: 'Protección integral para oficinas, comercios e instalaciones industriales con personal especializado y tecnología avanzada.'
    },
    {
      icon: Home,
      title: 'Seguridad Residencial',
      description: 'Vigilancia y protección personalizada para hogares, barrios privados y complejos residenciales.'
    },
    {
      icon: Users,
      title: 'Custodia Personal',
      description: 'Servicio de protección personal ejecutiva con profesionales altamente capacitados y discretos.'
    },
    {
      icon: Camera,
      title: 'Monitoreo y Vigilancia',
      description: 'Sistemas de videovigilancia las 24 horas con central de monitoreo y respuesta inmediata.'
    },
    {
      icon: Car,
      title: 'Traslado de Valores',
      description: 'Transporte seguro de dinero, documentos y objetos de valor con vehículos blindados.'
    },
    {
      icon: ShieldCheck,
      title: 'Consultoría en Seguridad',
      description: 'Análisis de riesgos y diseño de planes de seguridad personalizados para su empresa o propiedad.'
    }
  ];

  return (
    <section id="servicios" className="py-24 px-6 bg-neutral-950 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(212, 175, 55, 0.4) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">Nuestros Servicios</h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Soluciones integrales de seguridad adaptadas a tus necesidades específicas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-105"></div>
                <div className="relative p-8 border border-primary/30 rounded-lg backdrop-blur-sm h-full hover:border-primary/60 transition-all duration-300 bg-black/40">
                  <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h3 className="text-xl mb-4 text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-gray-300 text-lg mb-6">
            ¿Necesitas un servicio personalizado? Contáctanos para una consulta gratuita
          </p>
          <a 
            href="#contacto" 
            className="inline-block px-8 py-4 bg-primary text-black rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105"
          >
            Solicitar Información
          </a>
        </div>
      </div>
    </section>
  );
}