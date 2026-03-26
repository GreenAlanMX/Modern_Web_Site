import { useState } from "react"; // 1. Importación necesaria
import { Menu, X } from "lucide-react"; // Agregué 'X' para cerrar el menú

export default function Navbar() {
  // 2. Corregido 'useState' y valor inicial false
  const [mobileMenuIsOpen, setMobileIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          
          {/* LADO IZQUIERDO: Logo y Nombre */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="w-6 h-6 sm:h-8" 
            />
            <div className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-white">Code</span>
              <span className="text-blue-400">Flow</span>
            </div>
          </div>

          {/* CENTRO/DERECHA: Enlaces de navegación (Desktop) */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base transition-colors">
              Features
            </a>
            <a href="#Pricing" className="text-gray-300 hover:text-white text-sm lg:text-base transition-colors">
              Pricing
            </a>
            <a href="#Testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base transition-colors">
              Testimonials
            </a>
          </div>

          {/* BOTÓN: Menú hamburguesa (Móvil) */}
          <button 
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            onClick={() => setMobileIsOpen((prev) => !prev)}
          >
            {/* Cambia el icono dependiendo de si está abierto o no */}
            {mobileMenuIsOpen ? (
            <X /> 
            ) : ( 
            <Menu className="w-6 h-6" />)}
          </button>
        </div>
      </div>

      {/* MENÚ MÓVIL: Contenido que aparece al hacer clic */}
      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-3 sm:space-y-4">
            <a 
            href="#features"
             onClick={() => setMobileIsOpen(false)}
             className="block text-gray-300 hover:text-white py-2"
             >Features
            </a>
            <a 
            href="#Pricing"
             onClick={() => setMobileIsOpen(false)} 
            className="block text-gray-300 hover:text-white py-2"
            >
                Pricing
            </a>
            <a 
            href="#Testimonials" 
             onClick={() => setMobileIsOpen(false)}
            className="block text-gray-300 hover:text-white py-2"
            >
                Testimonials
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}