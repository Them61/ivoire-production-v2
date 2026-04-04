import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import type { Event as EventType } from '../types';

export default function EventCard({ event }: { event: EventType }) {
  const handleClick = (e: React.MouseEvent) => {
    if (event.id === 'independence-day-2026') {
      e.preventDefault();
      window.dispatchEvent(new Event('open-waitlist-popup'));
    }
  };

  return (
    <Link
      to={event.status === 'past' ? '/gallery' : `/events/${event.id}`}
      onClick={handleClick}
      className="group relative aspect-[3/4] rounded-3xl overflow-hidden glass border-white/5 block"
    >
      <img
        src={event.image_url}
        alt={event.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <div className="mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">
            {event.status === 'upcoming' ? 'À Venir' : 'Passé'}
          </span>
          <h3 className="text-3xl font-display font-black leading-none mb-4 uppercase">
            {event.title}
          </h3>
          
          {event.id !== 'independence-day-2026' && (
            <div className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mt-2">
              {event.status === 'upcoming' ? 'À VENIR' : 'SOUVENIR'}
            </div>
          )}
        </div>

        <div className="w-full bg-white text-bg py-4 rounded-2xl font-black uppercase tracking-tighter flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 md:translate-y-4 group-hover:translate-y-0 transition-all duration-500 md:flex hidden">
          {event.status === 'past' ? 'Voir la galerie' : "Voir l'expérience"}
          <ArrowRight className="w-4 h-4" />
        </div>
        
        <div className="w-full bg-white text-bg py-3 rounded-xl font-black uppercase tracking-tighter flex items-center justify-center gap-2 md:hidden">
          {event.status === 'past' ? 'Galerie' : "Détails"}
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
