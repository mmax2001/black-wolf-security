import { Target, Eye } from 'lucide-react';

export function MissionVision() {
  return (
    <section id="mision-vision" className="py-24 px-6 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">Misión y Visión</h2>
          <div className="h-1 w-24 bg-primary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Misión */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-lg transform group-hover:scale-105 transition-transform duration-300"></div>
            <div className="relative p-8 border border-primary/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-3xl text-primary">Misión</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Brindar servicios de seguridad integral de la más alta calidad, protegiendo 
                la vida, los bienes y la tranquilidad de nuestros clientes mediante soluciones 
                innovadoras y un equipo profesional altamente capacitado. Nos comprometemos a 
                superar las expectativas, actuando siempre con ética, responsabilidad y dedicación 
                absoluta.
              </p>
            </div>
          </div>

          {/* Visión */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-lg transform group-hover:scale-105 transition-transform duration-300"></div>
            <div className="relative p-8 border border-primary/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                  <Eye className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-3xl text-primary">Visión</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Ser reconocidos como la empresa líder en seguridad privada a nivel nacional e 
                internacional, distinguiéndonos por nuestra excelencia en el servicio, innovación 
                tecnológica y compromiso inquebrantable con la protección de nuestros clientes. 
                Aspiramos a establecer nuevos estándares en la industria de la seguridad.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}