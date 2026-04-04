import { motion } from 'motion/react';
import { Instagram, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MagicCard } from './ui/magic-card';

export default function Footer() {
  return (
    <footer className="bg-bg border-t border-white/5 pt-24 pb-12 px-6 relative overflow-hidden">
      <MagicCard className="max-w-7xl mx-auto border-none !bg-transparent backdrop-blur-none p-0 !shadow-none">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24 relative z-10">
          <div className="space-y-8">
            <Link to="/" className="inline-block group mb-2">
              <img 
                src="/assets/images/logo2.png" 
                alt="Ivoire Production Logo Icon" 
                className="w-40 md:w-56 h-auto object-contain object-left-top transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <p className="text-ink/50 text-sm leading-relaxed">
              La référence de l'événementiel Afro Chic haut de gamme. Créateur d'expériences immersives et exclusives depuis 2024.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/ivoire_production/" },
                { Icon: () => (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                ), href: "https://www.tiktok.com/@ivoire_production?lang=fr" },
                { Icon: Mail, href: "mailto:info@ivoireproduction.ca" }
              ].map((item, i) => (
                <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <item.Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-black uppercase mb-8 tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-ink/60 text-sm font-medium uppercase tracking-wider">
              <li><Link to="/events" className="hover:text-primary transition-colors">Événements</Link></li>
              <li><Link to="/vip" className="hover:text-primary transition-colors">Tables VIP</Link></li>
              <li><Link to="/gallery" className="hover:text-primary transition-colors">Galerie Vidéo</Link></li>
              <li><Link to="/partners" className="hover:text-primary transition-colors">Devenir Partenaire</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">À Propos</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-12">
            <div>
              <h4 className="font-display font-black uppercase mb-8 tracking-widest text-sm">Contact</h4>
              <ul className="space-y-4 text-ink/60 text-sm">
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-primary" />
                  info@ivoireproduction.ca
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary" />
                  450-531-3481
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  Montréal, QC
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-black uppercase mb-8 tracking-widest text-sm">Informations</h4>
              <ul className="space-y-4 text-ink/60 text-sm uppercase tracking-wider font-medium">
                <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ & Aide</Link></li>
                <li><Link to="/privacy" className="hover:text-primary transition-colors">Confidentialité</Link></li>
                <li><Link to="/terms" className="hover:text-primary transition-colors">Conditions Générales</Link></li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-display font-black uppercase mb-8 tracking-widest text-sm">Newsletter</h4>
            <p className="text-ink/50 text-xs mb-6 uppercase tracking-widest">Inscrivez-vous pour les accès prioritaires.</p>
            <form className="flex gap-2 mb-10" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm flex-1 focus:outline-none focus:border-primary" />
              <button className="bg-primary text-white p-3 rounded-xl hover:scale-105 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="p-6 border border-white/10 rounded-[1.5rem] bg-white/5 backdrop-blur-md group/access">
              <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-2 block group-hover/access:translate-x-1 transition-transform">Accès Exclusif</span>
              <p className="text-ink/60 text-xs leading-relaxed mb-4 group-hover/access:text-ink transition-colors">
                Rejoignez la Waitlist pour des avantages inédits et un accès VIP à la billetterie.
              </p>
              <Link to="/waitlist" className="text-xs font-black uppercase tracking-widest text-white hover:text-primary transition-colors flex items-center gap-2 w-fit">
                Rejoindre la Waitlist <ArrowRight className="w-3 h-3 group-hover/access:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6 relative z-10">
          <p className="text-[10px] text-ink/30 uppercase tracking-[0.3em]">
            © 2026 Ivoire Production. Tous droits réservés.
          </p>
          <div className="flex gap-8 text-[10px] text-ink/30 uppercase tracking-[0.3em]">
            <Link to="/terms" className="hover:text-ink transition-colors">Mentions Légales</Link>
            <Link to="/privacy" className="hover:text-ink transition-colors">Confidentialité</Link>
          </div>
        </div>
      </MagicCard>
    </footer>
  );
}
