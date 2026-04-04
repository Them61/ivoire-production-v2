import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Ticket, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function WaitlistPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-waitlist-popup', handleOpen);
    return () => window.removeEventListener('open-waitlist-popup', handleOpen);
  }, []);

  useEffect(() => {
    // Don't show on waitlist or confirmation pages
    if (location.pathname === '/waitlist' || location.pathname === '/waitlist-confirmation') {
      setIsOpen(false);
      return;
    }

    // Allow resetting for testing
    const params = new URLSearchParams(window.location.search);
    if (params.get('reset_popup') === 'true') {
      sessionStorage.removeItem('waitlist_popup_shown');
    }

    // Check if already shown in this session
    const hasShown = sessionStorage.getItem('waitlist_popup_shown');
    if (hasShown) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem('waitlist_popup_shown', 'true');
    }, 8000);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (location.pathname === '/waitlist' || location.pathname === '/waitlist-confirmation') {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-neutral-900 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Ticket className="w-8 h-8 text-primary" strokeWidth={1.5} />
                </div>
                <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">the official ivory independence day</span>
                <h2 className="text-3xl md:text-4xl font-display font-black uppercase leading-none tracking-tighter mb-4">
                  REJOIGNEZ LA <br /> <span className="text-primary">WAITLIST 2026</span>
                </h2>
              </div>

              <div className="space-y-4">
                <Link 
                  to="/waitlist"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-display font-black uppercase tracking-tighter text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group"
                >
                  Rejoindre la liste prioritaire
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <p className="text-[10px] text-center text-white/20 mt-8 uppercase tracking-widest">
                Places limitées. Accès prioritaire pour les premiers inscrits.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
