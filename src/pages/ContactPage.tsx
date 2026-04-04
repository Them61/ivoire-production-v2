import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function ContactPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="px-6 max-w-7xl mx-auto">
        <BackButton to="/" />
        <div className="text-center mb-20">
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Contact</span>
          <h1 className="text-5xl md:text-8xl font-display font-black uppercase leading-none mb-8">Parlons de <br /> <span className="text-gradient">Votre Projet</span></h1>
          <p className="text-ink/60 text-lg max-w-2xl mx-auto">
            Une question ? Une demande particulière ? Notre équipe est à votre écoute pour vous garantir une expérience sans faille.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-display font-black uppercase">Coordonnées</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-ink/70">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm">info@ivoireproduction.ca</span>
                </div>
                <div className="flex items-center gap-4 text-ink/70">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm">450-531-3481</span>
                </div>
                <div className="flex items-center gap-4 text-ink/70">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm">Montréal, QC</span>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-display font-black uppercase">Suivez-nous</h3>
              <div className="flex gap-4">
                {[
                  { Icon: Instagram, href: "https://www.instagram.com/ivoire_production/" },
                  { Icon: () => (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                  ), href: "https://www.tiktok.com/@ivoire_production?lang=fr" },
                  { Icon: Mail, href: "mailto:info@ivoireproduction.ca" }
                ].map((item, i) => (
                  <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                    <item.Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="glass p-12 rounded-[3rem]">
              <h3 className="text-2xl font-display font-black uppercase mb-8">Envoyez-nous un message</h3>
              <form className="grid sm:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4">Nom</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors" placeholder="Votre nom" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors" placeholder="votre@email.com" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4">Sujet</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors" placeholder="De quoi s'agit-il ?" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-ink/50 ml-4">Message</label>
                  <textarea className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors h-48" placeholder="Votre message..." />
                </div>
                <div className="sm:col-span-2">
                  <button className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-tighter text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20">
                    Envoyer le message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
