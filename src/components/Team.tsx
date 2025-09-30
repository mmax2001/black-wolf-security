import { ImageWithFallback } from './figma/ImageWithFallback';

export function Team() {
  return (
    <section id="equipo" className="py-24 px-6 bg-gradient-to-b from-black to-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">Nuestro Equipo</h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Profesionales altamente capacitados y comprometidos con tu seguridad
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-lg border border-primary/30">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1562739974-e15519c03d87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHRlYW0lMjBzdXJ2ZWlsbGFuY2V8ZW58MXx8fHwxNzU5MTc5NTQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Equipo de seguridad"
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-primary/30 mt-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758635732050-4188091f3d1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMHNlY3VyaXR5JTIwcGF0cm9sfGVufDF8fHx8MTc1OTE3OTU0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Patrulla nocturna"
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-primary/30 -mt-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1726064855971-f12e80d59680?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHNlY3VyaXR5JTIwc2VydmljZXN8ZW58MXx8fHwxNzU5MTc5NTQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Seguridad empresarial"
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-primary/30">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1736551944746-f3a4372aee7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMHNlY3VyaXR5JTIwcHJvdGVjdGlvbnxlbnwxfHx8fDE3NTkxNzk1NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Protección de edificios"
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl text-white mb-4">Personal Certificado</h3>
              <p className="text-gray-300 leading-relaxed">
                Nuestro equipo está conformado por profesionales con certificaciones nacionales e 
                internacionales en seguridad privada, formados en las mejores instituciones del sector.
              </p>
            </div>

            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl text-white mb-4">Capacitación Continua</h3>
              <p className="text-gray-300 leading-relaxed">
                Implementamos programas de entrenamiento constante para mantener a nuestro personal 
                actualizado en las últimas técnicas y protocolos de seguridad.
              </p>
            </div>

            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl text-white mb-4">Evaluación Rigurosa</h3>
              <p className="text-gray-300 leading-relaxed">
                Cada miembro de nuestro equipo pasa por un proceso de selección exhaustivo que incluye 
                verificación de antecedentes, evaluaciones psicológicas y pruebas de aptitud física.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}