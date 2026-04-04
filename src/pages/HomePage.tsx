import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Hero from '../components/Hero';
import TixtreeWidget from '../components/TixtreeWidget';
import { Event } from '../types';
import { events as staticEvents } from '../data/events';
import { Star, Shield, Music, Users } from 'lucide-react';
import { InteractiveGlobe } from '../components/ui/interactive-globe';
import { MagicCard } from '../components/ui/magic-card';
import TestimonialsSection from '../components/Testimonials';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setEvents(staticEvents);
    setLoading(false);
  }, []);

  const nextEvent = events.find(e => e.id === 'independence-day-2026') || events.find(e => e.status === 'upcoming');
  const pastIndependenceEvent = events.find(e => e.id === 'past-5');

  if (loading) return <div className="h-screen flex items-center justify-center font-display text-2xl animate-pulse">IVOIRE...</div>;

  return (
    <main className="relative">
      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-0 right-0 z-50 px-6 sm:hidden pointer-events-none">
        <a 
          href="https://www.tixtree.com/o/ivoireproduction" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full bg-primary text-white text-center py-4 rounded-2xl font-black uppercase tracking-widest shadow-[0_10px_40px_-10px_rgba(255,82,27,0.8)] pointer-events-auto"
        >
          Réserver mon billet
        </a>
      </div>

      <Hero event={nextEvent} backgroundImage="/assets/images/bg_accueil.jpg" />

      {/* Past Event Highlight - The Proof */}
      {pastIndependenceEvent && (
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm block mb-4">L'Édition Précédente</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase leading-[1.1]">
                Ce que vous avez <br/><span className="text-gradient">manqué</span>
              </h2>
            </div>
            
            <div className="relative group rounded-[3rem] overflow-hidden">
              <div className="aspect-[21/9] md:aspect-[21/7] relative w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                <img 
                  src={pastIndependenceEvent.image_url} 
                  alt={pastIndependenceEvent.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20 flex flex-col md:flex-row items-end justify-between gap-6">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-display font-black uppercase text-white mb-2">{pastIndependenceEvent.title}</h3>
                    <p className="text-white/80 max-w-lg md:text-lg">Un succès retentissant. Rejoignez-nous pour la prochaine édition qui s'annonce encore plus grandiose.</p>
                  </div>
                  <Link 
                    to="/gallery" 
                    className="bg-white text-black px-8 py-4 rounded-2xl font-black uppercase tracking-tighter hover:bg-primary hover:text-white transition-colors shrink-0"
                  >
                    Voir la galerie
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Value Proposition Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase leading-[1.1] mb-6">
            Pourquoi choisir <br/><span className="text-primary animate-pulse">Ivoire Production ?</span>
          </h2>
          <p className="text-ink/60 text-lg max-w-2xl mx-auto">
            Plus qu'une soirée, nous créons le point de rencontre incontournable de la communauté.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <MagicCard className="p-10 space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-primary/20 shadow-lg shadow-transparent group-hover:shadow-primary/20">
              <Star className="text-primary w-8 h-8 transition-transform duration-500 group-hover:scale-110 group-hover:text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-display font-black uppercase group-hover:text-primary transition-colors duration-300">Immersion Totale</h3>
            <p className="text-ink/60 leading-relaxed group-hover:text-ink/80 transition-colors">
              Une scénographie pensée pour vous transporter dans un univers afro-chic sans précédent. Chaque détail compte.
            </p>
          </MagicCard>
          
          <MagicCard className="p-10 space-y-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-white/20 shadow-lg shadow-transparent group-hover:shadow-white/20">
              <Shield className="text-white w-8 h-8 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-display font-black uppercase transition-colors duration-300">Service Premium</h3>
            <p className="text-ink/60 leading-relaxed group-hover:text-ink/80 transition-colors">
              Un accueil VIP personnalisé, un service aux tables réactif et une sécurité discrète pour une expérience sereine.
            </p>
          </MagicCard>
          
          <MagicCard className="p-10 space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-primary/20 shadow-lg shadow-transparent group-hover:shadow-primary/20">
              <Music className="text-primary w-8 h-8 transition-transform duration-500 group-hover:scale-110 group-hover:text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-display font-black uppercase group-hover:text-primary transition-colors duration-300">L'Ambiance</h3>
            <p className="text-ink/60 leading-relaxed group-hover:text-ink/80 transition-colors">
              Les meilleurs DJs, un public trié sur le volet et une atmosphère électrique qui rend chaque instant inoubliable.
            </p>
          </MagicCard>
        </div>

        <div className="mt-16 text-center">
          <a href="https://www.tixtree.com/o/ivoireproduction" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,82,27,0.3)]">
            Sécurisez votre place
          </a>
        </div>
      </section>

      {/* Social Proof */}
      <TestimonialsSection />

      {/* Local Impact Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Subtle top line separator */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        {/* Massive ambient spotlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row min-h-[500px] items-center">
            {/* Left content */}
            <div className="flex-1 flex flex-col justify-center py-10 md:py-20 md:pr-10 relative z-10">

              <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-black uppercase leading-[1.1] mb-6">
                Impact à
                <br />
                <span className="text-gradient">
                  Montréal
                </span>
              </h2>

              <p className="text-ink/60 max-w-md leading-relaxed mb-10 text-lg">
                Ancrée au cœur de la métropole québécoise, Ivoire Production rassemble la communauté autour d'événements d'exception célébrant la culture afro-urbaine.
              </p>

              <div className="flex items-center gap-8">
                <div>
                  <p className="text-3xl lg:text-5xl font-display font-black text-white">7+</p>
                  <p className="text-[10px] text-primary uppercase tracking-widest font-bold mt-2">Événements</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <p className="text-3xl lg:text-5xl font-display font-black text-white">2000+</p>
                  <p className="text-[10px] text-primary uppercase tracking-widest font-bold mt-2">Participants</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <p className="text-3xl lg:text-5xl font-display font-black text-white">100%</p>
                  <p className="text-[10px] text-primary uppercase tracking-widest font-bold mt-2">Montréal</p>
                </div>
              </div>
            </div>

            {/* Right — Globe */}
            <div className="flex-1 flex items-center justify-center p-4 md:p-0 min-h-[400px] relative">
              <InteractiveGlobe size={600} />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Private List */}
      <section className="py-32 relative overflow-hidden">
        {/* Soft elegant separator */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        {/* Cinematic Floor Glow effect */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-[100%] pointer-events-none opacity-60" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 transition-transform duration-700 hover:scale-[1.01]">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-primary/20 shadow-[0_0_30px_rgba(255,82,27,0.2)]">
            <Users className="w-10 h-10 text-primary" strokeWidth={1.5} />
          </div>
          
          <h2 className="text-5xl md:text-7xl font-display font-black uppercase mb-6 leading-[1.1] tracking-tighter">
            Rejoignez la
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
              Liste Privée
            </span>
          </h2>
          
          <p className="text-ink/60 text-lg md:text-xl mb-12 max-w-xl mx-auto">
            Soyez les premiers informés de nos événements secrets et bénéficiez d'accès prioritaires aux ventes.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto relative group" onSubmit={(e) => e.preventDefault()}>
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-full blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
            <input
              type="email"
              placeholder="Votre adresse email"
              className="relative flex-1 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-full px-8 py-5 focus:outline-none focus:border-primary/50 transition-colors text-white placeholder-white/30"
            />
            <button className="relative bg-primary text-white px-10 py-5 rounded-full font-black uppercase tracking-tighter hover:scale-105 active:scale-95 transition-transform shadow-[0_0_40px_-10px_rgba(255,82,27,0.5)]">
              S'inscrire
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
