import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { cn } from '../types';

const navLinks = [
  { name: 'Accueil', href: '/' },
  { name: 'Événements', href: '/events' },
  { name: 'Tables VIP', href: '/vip' },
  { name: 'Galerie', href: '/gallery' },
  { name: 'FAQ', href: '/faq' },
  { name: 'À propos', href: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4',
        scrolled ? 'bg-bg/80 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center group shrink-0">
          <img 
            src="/assets/images/logo2.png" 
            alt="Ivoire Production Logo" 
            className="h-24 md:h-32 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                'text-[11px] font-black uppercase tracking-[0.2em] hover:text-primary transition-colors',
                location.pathname === link.href ? 'text-primary' : 'text-white/60'
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-3">
            <Link
              to="/waitlist"
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all"
            >
              Liste d'attente
            </Link>
            <Link
              to="/events"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all"
            >
              Réserver
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-ink p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-bg/95 backdrop-blur-xl border-b border-white/5 p-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="text-4xl font-display font-black uppercase tracking-[0.05em] flex items-center justify-between group py-2"
              >
                {link.name}
                <ChevronRight className="text-primary w-8 h-8 group-hover:translate-x-2 transition-transform" />
              </Link>
            ))}
            <div className="flex flex-col gap-4 mt-8">
              <Link
                to="/waitlist"
                onClick={() => setIsOpen(false)}
                className="bg-white/5 border border-white/10 text-white text-center py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm"
              >
                Liste d'attente
              </Link>
              <Link
                to="/events"
                onClick={() => setIsOpen(false)}
                className="bg-primary text-white text-center py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm"
              >
                Réserver mon accès
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
