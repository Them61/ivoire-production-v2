import { motion } from 'motion/react';
import { Handshake, TrendingUp, Globe, Users } from 'lucide-react';
import BackButton from '../components/BackButton';
import { MagicCard } from '../components/ui/magic-card';

export default function PartnersPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="px-6 max-w-7xl mx-auto">
        <BackButton to="/" />
        <div className="text-center mb-20">
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Collaboration</span>
          <h1 className="text-5xl md:text-8xl font-display font-black uppercase leading-none mb-8">Partenariats <br /> <span className="text-gradient">& Sponsors</span></h1>
          <p className="text-ink/60 text-lg max-w-2xl mx-auto">
            Associez votre image à l'excellence. Ivoire Production offre des opportunités de visibilité premium auprès d'une audience ciblée et influente.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-32">
          <MagicCard className="p-12">
            <h2 className="text-3xl font-display font-black uppercase mb-8 hover:text-primary transition-colors tracking-widest text-center">Devenir Partenaire</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4 font-bold">Entreprise</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white" placeholder="Nom de votre société" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4 font-bold">Email Professionnel</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white" placeholder="contact@entreprise.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4 font-bold">Type de Partenariat</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors appearance-none text-white">
                  <option className="bg-bg">Sponsoring Événement</option>
                  <option className="bg-bg">Partenariat Annuel</option>
                  <option className="bg-bg">Activation de Marque</option>
                  <option className="bg-bg">Autre</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4 font-bold">Message</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors h-32 text-white" placeholder="Décrivez votre projet..." />
              </div>
              <button className="w-full bg-primary text-white py-6 rounded-2xl font-black uppercase tracking-widest text-sm transition-all hover:scale-[1.02] active:scale-[0.98]">
                Envoyer ma proposition
              </button>
            </form>
          </MagicCard>
        </div>
      </section>
    </main>
  );
}
