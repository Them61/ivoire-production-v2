import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Phone, Mail, User, Instagram } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function WaitlistPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const source = searchParams.get('src') || 'direct';

  useEffect(() => {
    // Meta Pixel removed
  }, []);

  const validatePhone = (phone: string) => {
    // Simple Canadian phone validation: 10 digits, optional +1 or 1
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length === 10 || (cleaned.length === 11 && cleaned.startsWith('1'));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get('fullName'),
      instagram: formData.get('instagram'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      source: formData.get('source')
    };

    if (!validatePhone(data.phone as string)) {
      setStatus('error');
      setErrorMessage('Veuillez entrer un numéro de téléphone canadien valide (10 chiffres).');
      return;
    }

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error('Erreur lors de l\'inscription');

      setStatus('success');
      navigate('/waitlist-confirmation');
    } catch (err) {
      setStatus('error');
      setErrorMessage('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white font-sans">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-24">
        <div className="mb-8">
          <BackButton to="/" />
        </div>
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-4 block">the official ivory independence day</span>
            <h1 className="text-4xl md:text-7xl font-display font-black uppercase leading-none tracking-tighter mb-6">
              ACCÈS ANTICIPÉ + <br /> <span className="text-primary">PRIX EXCLUSIF</span>
            </h1>
          </motion.div>
        </div>

        {/* Form Section */}
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[2.5rem]"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="hidden" name="source" value={source} />
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-4">Prénom</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" strokeWidth={1.5} />
                  <input 
                    type="text" 
                    name="fullName"
                    required
                    placeholder="Sarah" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:border-primary transition-colors text-white text-sm" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-4">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" strokeWidth={1.5} />
                  <input 
                    type="email" 
                    name="email"
                    required
                    placeholder="sarah@example.com" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:border-primary transition-colors text-white text-sm" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-4">Téléphone (Canada)</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" strokeWidth={1.5} />
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    placeholder="514-000-0000" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:border-primary transition-colors text-white text-sm" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-4">Instagram (Optionnel)</label>
                <div className="relative">
                  <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" strokeWidth={1.5} />
                  <input 
                    type="text" 
                    name="instagram"
                    placeholder="@votrecompte" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 focus:outline-none focus:border-primary transition-colors text-white text-sm" 
                  />
                </div>
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <p>{errorMessage}</p>
                </div>
              )}

              <button 
                disabled={status === 'loading'}
                className="w-full bg-primary text-white py-5 rounded-2xl font-display font-black uppercase tracking-tighter text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/30 disabled:opacity-50"
              >
                {status === 'loading' ? 'Inscription...' : 'Rejoindre la liste prioritaire'}
              </button>
            </form>

            <p className="text-[10px] text-center text-white/20 mt-8 uppercase tracking-widest">
              En vous inscrivant, vous acceptez de recevoir nos actualités exclusives.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

declare global {
  interface Window {
    fbq: any;
  }
}
