import { Mail, Phone, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

export function Contact() {
  return (
    <section id="contacto" className="py-24 px-6 bg-gradient-to-b from-neutral-950 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-4">Contacto</h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Estamos aquí para protegerte. Contáctanos y descubre cómo podemos ayudarte
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl text-white mb-8 text-center">Información de Contacto</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">Teléfono</h4>
                    <p className="text-gray-400">+54 11 1234-5678</p>
                    <p className="text-gray-400">0800-999-WOLF (9653)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">Email</h4>
                    <p className="text-gray-400">info@blackwolfsecurity.com</p>
                    <p className="text-gray-400">emergencias@blackwolfsecurity.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">Dirección</h4>
                    <p className="text-gray-400">Av. Corrientes 1234</p>
                    <p className="text-gray-400">Buenos Aires, Argentina</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">Horario de Atención</h4>
                    <p className="text-gray-400">Lunes a Viernes: 8:00 - 20:00</p>
                    <p className="text-gray-400">Emergencias: 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="border border-primary/30 rounded-lg p-8 bg-black/40 backdrop-blur-sm">
              <h3 className="text-2xl text-white mb-6 text-center">Síguenos en Redes Sociales</h3>
              <p className="text-gray-300 text-center mb-8">
                Mantente conectado con nosotros y recibe las últimas actualizaciones sobre seguridad
              </p>
              
              <div className="flex justify-center gap-6">
                <a 
                  href="https://facebook.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-all duration-300 hover:scale-110 group"
                  aria-label="Facebook"
                >
                  <Facebook className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-all duration-300 hover:scale-110 group"
                  aria-label="Instagram"
                >
                  <Instagram className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-all duration-300 hover:scale-110 group"
                  aria-label="X (Twitter)"
                >
                  <svg 
                    className="w-8 h-8 text-primary group-hover:text-white transition-colors" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}