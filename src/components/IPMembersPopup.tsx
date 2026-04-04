import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Instagram, Mail, CheckCircle2 } from 'lucide-react';

export default function IPMembersPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem('ip_members_popup_seen');
      if (!hasSeenPopup) {
        setIsOpen(true);
      }
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    sessionStorage.setItem('ip_members_popup_seen', 'true');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = {
      email: formData.get('email'),
      message: `Instagram: ${formData.get('instagram')}`,
      type: 'newsletter'
    };

    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      setStatus('success');
      setTimeout(closePopup, 2000);
    } catch (err) {
      setStatus('idle');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-neutral-900 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            <button 
              onClick={closePopup}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-12">
              {status === 'success' ? (
                <div className="text-center py-8 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto" />
                  <h3 className="text-2xl font-display font-black uppercase">Bienvenue Membre !</h3>
                  <p className="text-white/60">Vous faites maintenant partie de la communauté IP.</p>
                </div>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Communauté Exclusive</span>
                    <h2 className="text-3xl md:text-4xl font-display font-black uppercase leading-none tracking-tighter mb-4">
                      REJOIGNEZ LES <br /> <span className="text-primary">IP MEMBERS</span>
                    </h2>
                    <p className="text-white/50 text-sm">
                      Accédez aux coulisses, aux contenus exclusifs et aux infos en avant-première.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                      <input 
                        type="text" 
                        name="instagram"
                        required
                        placeholder="Votre Instagram" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:border-primary transition-colors text-white text-sm" 
                      />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                      <input 
                        type="email" 
                        name="email"
                        required
                        placeholder="Votre Email" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:border-primary transition-colors text-white text-sm" 
                      />
                    </div>
                    <button 
                      disabled={status === 'loading'}
                      className="w-full bg-primary text-white py-4 rounded-2xl font-display font-black uppercase tracking-tighter text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20 disabled:opacity-50"
                    >
                      {status === 'loading' ? 'INSCRIPTION...' : 'DEVENIR MEMBRE'}
                    </button>
                  </form>

                  <p className="text-[10px] text-center text-white/20 mt-8 uppercase tracking-widest">
                    En rejoignant, vous acceptez de recevoir nos actualités exclusives.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
