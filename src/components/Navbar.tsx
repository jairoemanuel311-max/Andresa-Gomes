import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-pearl/92 backdrop-blur-xl border-b border-gray-light h-20' : 'bg-transparent h-24'
      }`}
    >
      <div className="container mx-auto px-12 h-full flex items-center justify-between">
        <a href="#" className="flex flex-col group">
          <span className="font-serif text-2xl tracking-widest uppercase text-graphite leading-tight">
            Florence
          </span>
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold font-medium">
             Andresa Gomes · Estética
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-10">
          <ul className="flex gap-10 list-none">
            {[
              { label: 'Tratamentos', id: 'tratamentos' },
              { label: 'Sobre', id: 'sobre' },
              { label: 'Localização', id: 'localizacao' }
            ].map((item) => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`}
                  className="text-[11px] font-medium tracking-[0.2em] uppercase text-gray-mid hover:text-gold transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a 
            href="https://wa.me/5516992460102?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener"
            className="bg-gold text-white px-8 py-3 text-[11px] uppercase tracking-[0.2em] hover:opacity-90 transition-opacity"
          >
            Agendar
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-graphite"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full inset-x-0 bg-pearl border-b border-gray-light md:hidden"
          >
            <ul className="flex flex-col items-center py-8 gap-6">
              {[
                { label: 'Tratamentos', id: 'tratamentos' },
                { label: 'Sobre', id: 'sobre' },
                { label: 'Localização', id: 'localizacao' }
              ].map((item) => (
                <li key={item.id}>
                  <a 
                    href={`#${item.id}`}
                    className="text-[0.8rem] font-medium tracking-[0.18em] uppercase text-gray-mid hover:text-gold"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="https://wa.me/5516992460102?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
                  target="_blank"
                  rel="noopener"
                  className="btn-primary"
                  onClick={() => setIsOpen(false)}
                >
                  Agendar Consulta
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
