import { ImageWithFallback } from './figma/ImageWithFallback';
import { Shield } from 'lucide-react';

export function About() {
  return (
    <section id="presentacion" className="py-24 px-6 bg-gradient-to-b from-black to-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
            <div className="relative overflow-hidden rounded-lg border border-primary/30">
              <ImageWithFallback
                src="https://tse2.mm.bing.net/th/id/OIP.ZTqL-_TN8KL4XXpRFjPflAHaFu?pid=Api&P=0&w=300&h=300"
                alt="Seguridad profesional"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Content Side */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-primary" />
              <h2 className="text-4xl md:text-5xl text-primary">Presentación de la Empresa</h2>
            </div>
            
            <div className="space-y-6 text-gray-300">
              <p>
                Black Wolf Security S.R.L. es una empresa líder en servicios de seguridad integral, 
                comprometida con la protección de personas, bienes e instalaciones.
              </p>
              
              <p>
                Fundada con el propósito de brindar tranquilidad y confianza a nuestros clientes, 
                nos especializamos en ofrecer soluciones de seguridad personalizadas que se adaptan 
                a las necesidades específicas de cada sector.
              </p>
              
              <p>
                Nuestro equipo está conformado por profesionales altamente capacitados y certificados, 
                con amplia experiencia en el sector de la seguridad privada. Utilizamos tecnología 
                de vanguardia y protocolos internacionales para garantizar la máxima protección.
              </p>

              <p>
                Trabajamos bajo los más altos estándares de calidad y ética profesional, 
                manteniendo siempre la discreción y confidencialidad que nuestros clientes requieren.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}