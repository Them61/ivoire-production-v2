import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Share2, Instagram, MessageCircle, Copy } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function WaitlistConfirmationPage() {
  const shareUrl = window.location.origin + '/waitlist';

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('Lien copié !');
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`Rejoins la liste d'accès anticipé pour Independence Day 2026 avec Ivoire Production ! ${shareUrl}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white font-sans flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 p-12 rounded-[3rem] shadow-2xl shadow-primary/10"
        >
          <div className="mb-8">
            <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
            <h1 className="text-3xl md:text-4xl font-display font-black uppercase leading-none tracking-tighter mb-4">
              You are now on the <br /> <span className="text-primary">Early Access List</span>
            </h1>
            <p className="text-white/60 text-sm">
              Félicitations ! Vous recevrez bientôt des nouvelles exclusives et un accès prioritaire à la billetterie.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Partagez avec vos amis</p>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={shareWhatsApp}
                className="flex items-center justify-center gap-2 bg-green-500/10 border border-green-500/20 text-green-500 py-4 rounded-2xl font-display font-black uppercase tracking-tighter text-xs transition-all hover:bg-green-500/20"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
              <button 
                onClick={() => window.open('https://instagram.com/ivoireproduction', '_blank')}
                className="flex items-center justify-center gap-2 bg-pink-500/10 border border-pink-500/20 text-pink-500 py-4 rounded-2xl font-display font-black uppercase tracking-tighter text-xs transition-all hover:bg-pink-500/20"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </button>
            </div>

            <button 
              onClick={copyLink}
              className="w-full flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white/60 py-4 rounded-2xl font-display font-black uppercase tracking-tighter text-xs transition-all hover:bg-white/10"
            >
              <Copy className="w-4 h-4" />
              Copier le lien
            </button>
          </div>
        </motion.div>

        <div className="mt-12">
          <button 
            onClick={() => {
              window.location.href = '/';
            }}
            className="w-full max-w-sm mx-auto flex items-center justify-center gap-2 bg-primary/20 border border-primary/50 text-white py-4 px-8 rounded-2xl font-display font-black uppercase tracking-tighter text-sm transition-all hover:bg-primary/40 hover:scale-105"
          >
            RETOURNER À L'ACCUEIL
          </button>
        </div>
      </div>
    </div>
  );
}
