import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import TestimonialsSection from '../components/Testimonials';
import { Event } from '../types';
import { events as staticEvents } from '../data/events';
import BackButton from '../components/BackButton';

export default function EventsList() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

  useEffect(() => {
    setEvents(staticEvents);
  }, []);

  const upcomingEvents = events.filter(e => e.status === 'upcoming');
  const pastEvents = events.filter(e => e.status === 'past');
  
  const featuredEvent = upcomingEvents.find(e => e.id.toLowerCase().includes('independence')) || upcomingEvents[0];
  const otherUpcoming = upcomingEvents.filter(e => e.id !== featuredEvent?.id);

  return (
    <main className="pt-32">
      <section className="px-6 max-w-7xl mx-auto pb-24">
        <BackButton to="/" />
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl md:text-8xl font-display font-black uppercase leading-none mb-4">Calendrier <br /> <span className="text-primary">Événementiel</span></h1>
          </div>

          <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10 self-start">
            {(['upcoming', 'past'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                  filter === f ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-ink/50 hover:text-ink'
                }`}
              >
                {f === 'upcoming' ? 'À Venir' : 'Passé'}
              </button>
            ))}
          </div>
        </div>

        {filter === 'upcoming' ? (
          <div className="space-y-12">
            {featuredEvent && (
              <div className="mb-16">
                <h2 className="text-2xl font-display font-bold uppercase mb-8 text-primary tracking-widest">En Vedette</h2>
                <div className="relative group">
                  <div className="grid md:grid-cols-2 gap-8 items-center glass p-8 rounded-[3rem] border-primary/20 transition-all duration-500 group-hover:border-primary/40 group-hover:shadow-2xl group-hover:shadow-primary/5">
                    <Link to={`/events/${featuredEvent.id}`} className="aspect-video rounded-3xl overflow-hidden block relative">
                      {featuredEvent.id === 'independence-day-2026' ? (
                        <div className="absolute inset-0 bg-black flex flex-col items-center justify-center transition-transform duration-700 group-hover:scale-105">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-black to-primary/5 animate-pulse" />
                          <div 
                            className="relative z-10 flex flex-col items-center justify-center gap-6 cursor-pointer hover:scale-105 transition-transform w-full h-full"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              window.location.href = '/waitlist';
                            }}
                          >
                            <div className="relative w-28 h-28 flex items-center justify-center">
                              <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin" style={{ animationDuration: '3s' }} />
                              <div className="absolute inset-2 border-b-2 border-white/50 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                              <span className="text-primary font-bold tracking-widest text-sm uppercase animate-pulse">2026</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-primary/80 to-white animate-pulse">
                              Coming Soon
                            </h2>
                            <p className="text-white/40 text-xs tracking-[0.3em] uppercase">L'expérience ultime se prépare</p>
                          </div>
                        </div>
                      ) : (
                        <img 
                          src={featuredEvent.image_url} 
                          alt={featuredEvent.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </Link>
                    <div className="space-y-6">
                      {featuredEvent.id !== 'independence-day-2026' && (
                        <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm block">
                          {new Date(featuredEvent.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </span>
                      )}
                      <Link to={`/events/${featuredEvent.id}`} className="block">
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-display font-black uppercase leading-[1.1] group-hover:text-primary transition-colors break-words hyphens-auto">
                          {featuredEvent.title}
                        </h3>
                      </Link>
                      <p className="text-ink/60 text-lg">
                        {featuredEvent.description}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        <a 
                          href={featuredEvent.id === 'day-party-semester-2026' ? "https://www.tixtree.com/e/1st-day-party-3e87f393f4b8" : "https://www.tixtree.com/o/ivoireproduction"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-xl shadow-primary/20"
                        >
                          Réserver mon accès
                        </a>
                        <Link 
                          to={`/events/${featuredEvent.id}`}
                          className="glass px-8 py-4 rounded-2xl font-black uppercase tracking-tighter hover:bg-white/10 transition-colors"
                        >
                          Détails
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h2 className="text-2xl font-display font-bold uppercase mb-8 tracking-widest">Day Parties & Plus</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherUpcoming.map((event) => (
                  <div key={event.id}>
                    <EventCard event={event} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pastEvents.map((event) => (
              <div key={event.id}>
                <EventCard event={event} />
              </div>
            ))}
          </div>
        )}

        {((filter === 'upcoming' && upcomingEvents.length === 0) || (filter === 'past' && pastEvents.length === 0)) && (
          <div className="py-32 text-center glass rounded-3xl">
            <p className="text-ink/40 font-display text-xl uppercase">Aucun événement trouvé</p>
          </div>
        )}
      </section>

      <TestimonialsSection />
    </main>
  );
}
