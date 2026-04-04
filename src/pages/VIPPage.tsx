import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Star, Users, GlassWater, Crown, CheckCircle2, AlertCircle } from 'lucide-react';
import { Event } from '../types';
import { events as staticEvents } from '../data/events';
import BackButton from '../components/BackButton';
import { MagicCard } from '../components/ui/magic-card';

export default function VIPPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    setEvents(staticEvents.filter((e: Event) => e.status === 'upcoming'));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: `${formData.get('firstname')} ${formData.get('lastname')}`,
      email: formData.get('email'),
      phone: formData.get('phone'),
      event_id: formData.get('event'),
      message: `Nombre de personnes: ${formData.get('guests')}`,
      type: 'vip_request'
    };

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (res.ok) setStatus('success');
      else setStatus('error');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section - Image 2 */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute top-32 left-6 z-20">
          <BackButton to="/" />
        </div>
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/images/bg_viptable.png"
            alt="Elegant Bar Lounge"
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-4 block">
            SERVICE EXCLUSIF
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-black uppercase leading-none mb-6 tracking-tighter">
            Tables VIP
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Une expérience sur-mesure réservée à ceux qui ne font aucun compromis sur le standing.
          </p>
        </div>
      </section>

      {/* Features - Image 2 */}
      <section className="px-6 max-w-7xl mx-auto -mt-20 relative z-20 mb-32">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Crown, title: "ACCÈS PRIORITAIRE", desc: "Entrée sans attente avec accueil personnalisé." },
            { icon: GlassWater, title: "SERVICE BOUTEILLE", desc: "Sélection premium avec hôte dédié à votre table." },
            { icon: Star, title: "BILLETS GRATUITS POUR TOUS LES MEMBRES", desc: "Accès inclus pour tous les invités de la table." },
            { icon: Users, title: "GROUPES", desc: "Tables de 5 à 30 personnes, personnalisables." },
          ].map((item, i) => (
            <MagicCard 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 text-center group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 group-hover:bg-primary/20">
                <item.icon className="text-primary w-6 h-6 group-hover:text-white transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-display font-black uppercase mb-3 tracking-tight group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">{item.desc}</p>
            </MagicCard>
          ))}
        </div>
      </section>

      {/* Form Section - Image 3 */}
      <section className="px-6 max-w-4xl mx-auto pb-32">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-4 block">
            RÉSERVATION
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">
            DEMANDE VIP
          </h2>
          <p className="text-white/50">
            Remplissez ce formulaire et notre équipe vous contactera dans les 24h.
          </p>
        </div>

        {status === 'success' ? (
          <div className="glass p-12 rounded-[3rem] text-center space-y-6">
            <CheckCircle2 className="w-20 h-20 text-primary mx-auto" />
            <h3 className="text-3xl font-display font-black uppercase">Demande Envoyée</h3>
            <p className="text-white/60">Votre demande a été transmise à info@ivoireproduction.ca. Notre équipe vous contactera sous 24h.</p>
            <button 
              onClick={() => setStatus('idle')}
              className="text-primary font-bold uppercase tracking-widest text-sm hover:underline"
            >
              Envoyer une autre demande
            </button>
          </div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            {status === 'error' && (
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg flex items-center gap-3 text-red-500 text-sm">
                <AlertCircle className="w-5 h-5" />
                Une erreur est survenue. Veuillez réessayer ou nous contacter directement.
              </div>
            )}
            <div className="grid md:grid-cols-2 gap-6">
              <input 
                type="text" 
                name="firstname"
                required
                placeholder="Prénom" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white" 
              />
              <input 
                type="text" 
                name="lastname"
                required
                placeholder="Nom" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white" 
              />
            </div>
            
            <input 
              type="email" 
              name="email"
              required
              placeholder="Email" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white" 
            />
            
            <input 
              type="tel" 
              name="phone"
              required
              placeholder="Téléphone" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white" 
            />

            <div className="relative">
              <select 
                name="event"
                required
                className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white appearance-none cursor-pointer"
              >
                <option value="" className="bg-neutral-900">Sélectionner un événement</option>
                {events.map(event => (
                  <option key={event.id} value={event.id} className="bg-neutral-900">
                    {event.title} — {new Date(event.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                  </option>
                ))}
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>

            <div className="relative">
              <select 
                name="guests"
                required
                className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-colors text-white appearance-none cursor-pointer"
              >
                <option value="" className="bg-neutral-900">Nombre de personnes</option>
                <option value="5-10" className="bg-neutral-900">5-10 personnes</option>
                <option value="11-20" className="bg-neutral-900">11-20 personnes</option>
                <option value="21-30" className="bg-neutral-900">21-30 personnes</option>
                <option value="30+" className="bg-neutral-900">Plus de 30 personnes</option>
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>

            <button 
              disabled={status === 'loading'}
              className="w-full bg-primary hover:bg-primary/90 text-white py-5 rounded-2xl font-display font-black uppercase tracking-tighter text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? 'ENVOI EN COURS...' : 'ENVOYER MA DEMANDE VIP'}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
