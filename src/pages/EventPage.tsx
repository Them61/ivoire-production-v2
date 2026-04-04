import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Music, Shield, Info, Check, ArrowRight, Loader2 } from 'lucide-react';
import { Event } from '../types';
import { events as staticEvents } from '../data/events';
import BackButton from '../components/BackButton';
import TixtreeWidget from '../components/TixtreeWidget';

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundEvent = staticEvents.find(e => e.id === id);
    if (foundEvent) {
      setEvent(foundEvent);
    }
    setLoading(false);
  }, [id]);

  const getBgImage = (eventId: string, defaultUrl: string) => {
    switch (eventId) {
      case 'day-party-semester-2026': return '/assets/images/bg_dp1.png';
      case 'all-white-day-party-2026': return '/assets/images/bg_dp2.png';
      case 'jersey-day-party-2026': return '/assets/images/bg_dp3.png';
      default: return defaultUrl;
    }
  };

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
      <div className="font-display text-2xl animate-pulse uppercase tracking-widest">Chargement de l'expérience...</div>
    </div>
  );
  
  if (!event) return (
    <div className="h-screen flex flex-col items-center justify-center gap-6">
      <h2 className="text-4xl font-display font-bold uppercase">Événement non trouvé</h2>
      <Link to="/events" className="bg-primary text-white px-8 py-4 rounded-2xl font-bold uppercase tracking-tighter">
        Retour au calendrier
      </Link>
    </div>
  );

  return (
    <main className="pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-end pb-24">
        <div className="absolute top-24 md:top-32 left-6 z-20">
          <BackButton to="/events" />
        </div>
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          {event.id === 'independence-day-2026' ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-black to-primary/5 animate-pulse" />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                className="relative z-10 flex flex-col items-center gap-6 mt-16 cursor-pointer hover:scale-105 transition-transform"
                onClick={() => {
                  window.location.href = '/waitlist';
                }}
              >
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin" style={{ animationDuration: '3s' }} />
                  <div className="absolute inset-2 border-b-2 border-white/50 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                  <span className="text-primary font-bold tracking-widest text-xs uppercase animate-pulse">2026</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-primary/80 to-white animate-pulse">
                  Coming Soon
                </h2>
                <p className="text-white/40 text-sm tracking-[0.3em] uppercase">L'expérience ultime se prépare</p>
              </motion.div>
            </div>
          ) : (
            <img
              src={getBgImage(event.id, event.image_url)}
              alt={event.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            {event.id !== 'independence-day-2026' && (
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
                {new Date(event.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
              </span>
            )}
            <h1 className="text-5xl md:text-7xl font-display font-bold uppercase leading-[0.9] mb-8 tracking-tight">
              {event.title}
            </h1>
            {event.id !== 'independence-day-2026' && (
              <div className="flex flex-wrap gap-6 text-ink/80 font-medium uppercase tracking-widest text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  {event.location}, {event.city}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  16:00 - 23:00
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-16 mt-16">
        {/* Left Content */}
        <div className="lg:col-span-2 space-y-24">
          {/* Experience */}
          <section>
            <h2 className="text-3xl font-display font-black uppercase mb-8">L'Expérience</h2>
            <p className="text-xl text-white/60 leading-relaxed mb-12 whitespace-pre-line">
              {event.description}
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="glass p-10 rounded-[2.5rem] space-y-4">
                <Music className="text-primary w-8 h-8" />
                <h3 className="text-xl font-display font-black uppercase tracking-widest">Ambiance</h3>
                <p className="text-white/40 text-xs font-black uppercase tracking-widest mt-4">A VENIR</p>
              </div>
              <div className="glass p-10 rounded-[2.5rem] space-y-4">
                <Shield className="text-primary w-8 h-8" />
                <h3 className="text-xl font-display font-black uppercase tracking-widest">Dress Code</h3>
                <p className="text-white/40 text-xs font-black uppercase tracking-widest mt-4">A VENIR</p>
              </div>
            </div>
          </section>

          {/* Practical Info */}
          <section>
            <h2 className="text-3xl font-display font-black uppercase mb-8">Infos Pratiques</h2>
            <div className="glass p-12 rounded-[3rem] text-center">
              <Info className="w-10 h-10 text-primary mx-auto mb-6" />
              <p className="text-white/40 text-sm font-black uppercase tracking-[0.3em]">À VENIR</p>
            </div>
          </section>
        </div>

        {/* Sidebar / Ticketing */}
        <aside className="relative">
          <div className="sticky top-32 space-y-8">
            <div className="glass p-8 rounded-[2rem] border-primary/20 shadow-2xl shadow-primary/5">
              <h3 className="text-2xl font-display font-bold uppercase mb-8">Billetterie</h3>
              
              <a 
                href={event.id === 'day-party-semester-2026' ? "https://www.tixtree.com/e/1st-day-party-3e87f393f4b8" : "https://www.tixtree.com/o/ivoireproduction"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-primary hover:bg-primary/90 text-white py-5 rounded-2xl font-bold uppercase tracking-tight text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20 mb-4 flex items-center justify-center gap-3"
              >
                Réserver mon accès
              </a>
            </div>

            <div className="glass p-8 rounded-[2rem] text-center">
              <h4 className="text-xl font-display font-bold uppercase mb-4">Tables & Groupes</h4>
              <p className="text-ink/60 text-sm mb-6">Pour une expérience sur mesure avec service bouteille.</p>
              <Link
                to="/vip"
                className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-tighter hover:gap-4 transition-all"
              >
                Demande de réservation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 z-40 bg-gradient-to-t from-bg to-transparent">
        <a 
          href={event.id === 'day-party-semester-2026' ? "https://www.tixtree.com/e/1st-day-party-3e87f393f4b8" : "https://www.tixtree.com/o/ivoireproduction"}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-primary text-white py-5 rounded-2xl font-bold uppercase tracking-tight text-lg shadow-2xl shadow-primary/40 flex items-center justify-center gap-3"
        >
          Réserver mon accès
        </a>
      </div>
    </main>
  );
}
