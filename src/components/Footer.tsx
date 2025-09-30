import { Shield, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-primary/30">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <span className="text-primary tracking-wider">Black Wolf Security</span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Empresa líder en servicios de seguridad integral. Protegiendo lo que más valoras 
              con profesionalismo, tecnología de vanguardia y compromiso inquebrantable.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-primary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center hover:bg-primary/30 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#presentacion" className="text-gray-400 hover:text-primary transition-colors">Nosotros</a></li>
              <li><a href="#servicios" className="text-gray-400 hover:text-primary transition-colors">Servicios</a></li>
              <li><a href="#equipo" className="text-gray-400 hover:text-primary transition-colors">Equipo</a></li>
              <li><a href="#contacto" className="text-gray-400 hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Emergency Contact */}
          <div>
            <h3 className="text-white mb-4">Emergencias</h3>
            <div className="space-y-2">
              <p className="text-gray-400">Línea 24/7:</p>
              <p className="text-primary text-xl">0800-911-WOLF</p>
              <p className="text-gray-400 mt-4">Email:</p>
              <p className="text-primary">emergencias@blackwolfsecurity.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              &copy; {currentYear} Black Wolf Security S.R.L. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-primary transition-colors">Términos y Condiciones</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}