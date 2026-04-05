import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { events as staticEvents } from '../data/events';
import { Event } from '../types';
import {
  Star, Shield, Music, Users, MapPin, ArrowRight,
  Calendar, Clock, ChevronRight, Ticket, GlassWater,
  Flame, Zap, Check, Crown, Mail
} from 'lucide-react';
import { Marquee } from '../components/ui/marquee';
import { MagicCard } from '../components/ui/magic-card';
import TestimonialsSection from '../components/Testimonials';
import { InteractiveGlobe } from '../components/ui/interactive-globe';
import AnimatedNumberCountdown from '../components/ui/countdown-number';
import { FloatingPaths } from '../components/ui/background-paths';




/* ─── Running Ticker ─────────────────────────────────────── */
const tickerItems = [
  '🇨🇮 THE OFFICIAL IVORY COAST INDEPENDENCE DAY',
  '🎶 7 AOÛT 2026 • MONTRÉAL',
  '🔥 BILLETS DISPONIBLES MAINTENANT',
  '💎 TABLES VIP LIMITÉES',
  '🎤 LES MEILLEURS DJs AFRO-URBAIN',
  '🌍 LA COMMUNAUTÉ IVOIRIENNE SE RETROUVE',
];

function Ticker() {
  return (
    <div className="w-full bg-primary overflow-hidden py-3 border-y border-orange-600/30">
      <Marquee className="[--duration:30s] [--gap:4rem]" repeat={3}>
        {tickerItems.map((item, i) => (
          <span key={i} className="text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] whitespace-nowrap px-8">
            {item}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* ─── Event Card ─────────────────────────────────────────── */
function EventCardHome({ event, featured = false }: { event: Event; featured?: boolean }) {
  const dateObj = new Date(event.date);
  const dateStr = dateObj.toLocaleDateString('fr-CA', { day: '2-digit', month: 'long', year: 'numeric' });
  const timeStr = dateObj.toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' });

  if (featured) {
    return (
      <Link to={`/events/${event.id}`} className="group relative rounded-3xl overflow-hidden block">
        <div className="aspect-[16/9] md:aspect-[21/9] relative">
          <img src={event.image_url} alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute top-6 left-6 flex gap-2">
            <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
              À venir
            </span>
            <span className="bg-white/10 backdrop-blur-sm text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10">
              Événement phare
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-3">
                <Calendar className="inline w-3 h-3 mr-1" />{dateStr} • <Clock className="inline w-3 h-3 mr-1" />{timeStr}
              </p>
              <h3 className="text-3xl md:text-5xl font-display font-black text-white uppercase leading-tight mb-2">{event.title}</h3>
              <p className="text-white/60 flex items-center gap-1.5 text-sm">
                <MapPin className="w-4 h-4" />{event.location}, {event.city}
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
              <div className="flex gap-3">
                <div className="text-center">
                  <div className="text-white text-xs uppercase tracking-widest font-bold mb-1">GA</div>
                  <div className="text-white font-black text-xl">{event.price_ga}$</div>
                </div>
                <div className="w-px bg-white/10" />
                <div className="text-center">
                  <div className="text-primary text-xs uppercase tracking-widest font-bold mb-1">VIP</div>
                  <div className="text-primary font-black text-xl">{event.price_vip}$</div>
                </div>
              </div>
              <span className="bg-white text-black group-hover:bg-primary group-hover:text-white transition-colors px-6 py-3 rounded-full font-black uppercase tracking-tighter text-sm flex items-center gap-2">
                Réserver <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/events/${event.id}`} className="group block">
      <MagicCard className="p-0 overflow-hidden rounded-2xl">
        <div className="aspect-[4/3] relative overflow-hidden">
          <img src={event.image_url} alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="bg-primary/90 backdrop-blur-sm text-white text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full">
              {event.price_ga}$ GA
            </span>
          </div>
        </div>
        <div className="p-5">
          <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-1">{dateStr}</p>
          <h3 className="text-lg font-display font-black text-white uppercase leading-tight mb-1">{event.title}</h3>
          <p className="text-white/40 text-xs flex items-center gap-1"><MapPin className="w-3 h-3" />{event.city}</p>
        </div>
      </MagicCard>
    </Link>
  );
}

/* ─── Concert Listing Row ─────────────────────────────────── */
function ConcertRow({ event, index }: { event: Event; index: number }) {
  const dateObj = new Date(event.date);
  const month = dateObj.toLocaleDateString('fr-CA', { month: 'short' }).toUpperCase();
  const day = dateObj.toLocaleDateString('fr-CA', { day: '2-digit' });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={`/events/${event.id}`}
        className="flex items-center gap-4 md:gap-8 p-4 md:p-6 rounded-2xl border border-white/5 hover:border-primary/30 hover:bg-white/[0.03] transition-all duration-300 group"
      >
        <div className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 border border-primary/20 rounded-xl flex flex-col items-center justify-center shrink-0">
          <span className="text-primary text-[9px] font-black uppercase tracking-widest">{month}</span>
          <span className="text-white font-display font-black text-xl leading-none">{day}</span>
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-white font-display font-black uppercase text-base md:text-lg truncate group-hover:text-primary transition-colors">{event.title}</h4>
          <p className="text-white/40 text-xs flex items-center gap-1.5 mt-0.5">
            <MapPin className="w-3 h-3 shrink-0" />{event.location}, {event.city}
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-6 shrink-0">
          <div className="text-right">
            <div className="text-white/30 text-[9px] uppercase tracking-widest">GA</div>
            <div className="text-white font-black text-sm">{event.price_ga}$</div>
          </div>
          <div className="text-right">
            <div className="text-primary text-[9px] uppercase tracking-widest">VIP</div>
            <div className="text-primary font-black text-sm">{event.price_vip}$</div>
          </div>
        </div>

        <span className="w-9 h-9 rounded-full border border-white/10 group-hover:border-primary group-hover:bg-primary flex items-center justify-center transition-all duration-300 shrink-0">
          <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
        </span>
      </Link>
    </motion.div>
  );
}

/* ─── Newsletter Form ─────────────────────────────────────── */
function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type: 'newsletter' }),
      });
    } catch (_) {}
    setSubmitted(true);
  };

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-[100%] pointer-events-none opacity-60" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-primary/20 shadow-[0_0_30px_rgba(255,82,27,0.2)]">
          <Mail className="w-10 h-10 text-primary" strokeWidth={1.5} />
        </div>

        <h2 className="text-5xl md:text-7xl font-display font-black uppercase mb-6 leading-[1.1] tracking-tighter">
          Liste<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">Privée</span>
        </h2>
        <p className="text-white/50 text-lg md:text-xl mb-12 max-w-xl mx-auto">
          Événements secrets, préventes exclusives, accès prioritaires. Rejoignez les insiders.
        </p>

        {submitted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-primary/10 border border-primary/30 rounded-3xl p-10 text-white"
          >
            <Flame className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="font-display font-black text-2xl uppercase mb-2">Vous êtes dans la liste !</p>
            <p className="text-white/50">On vous contacte en premier pour les prochains événements.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-full blur opacity-0 group-hover:opacity-100 transition duration-1000" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Votre adresse email"
              required
              className="relative flex-1 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-full px-8 py-5 focus:outline-none focus:border-primary/50 transition-colors text-white placeholder-white/30"
            />
            <button type="submit" className="relative bg-primary text-white px-10 py-5 rounded-full font-black uppercase tracking-tighter hover:scale-105 active:scale-95 transition-transform shadow-[0_0_40px_-10px_rgba(255,82,27,0.5)]">
              S'inscrire
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ─── VIP Section ─────────────────────────────────────────── */
function VIPSection() {
  const vipPerks = [
    { icon: GlassWater, title: 'Tables Premium', desc: 'Espace réservé avec service aux tables dédié et bouteilles incluses.' },
    { icon: Star, title: 'Accès Prioritaire', desc: 'Entrée sans file, accueil personnalisé dès votre arrivée.' },
    { icon: Zap, title: 'Expérience Totale', desc: 'Zone VIP exclusive avec vue sur scène et ambiance premium.' },
    { icon: Shield, title: 'Service Premium', desc: 'Hôtes dédiés, sécurité discrète, confort garanti toute la nuit.' },
  ];

  return (
    <section className="py-36 md:py-40 px-6 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-20 xl:gap-28 items-center">
          <div>
            <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-6">Expérience Exclusive</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase leading-[1.05] mb-8">
              Réservez<br />
              <span className="text-gradient">Votre Table<br />VIP</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-md">
              Vivez l'indépendance dans un tout autre registre. Tables privées, service haut de gamme, accès backstage. Une expérience au-delà de la fête.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/vip" className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,82,27,0.3)] flex items-center gap-2">
                <GlassWater className="w-5 h-5" /> Réserver ma table
              </Link>
              <Link to="/vip" className="border border-white/10 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-tighter hover:bg-white/5 transition-colors flex items-center gap-2">
                Voir les formules <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {vipPerks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <MagicCard className="p-8 space-y-5 h-full">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <perk.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-display font-black text-base uppercase text-white group-hover:text-primary transition-colors">{perk.title}</h4>
                  <p className="text-white/40 text-xs leading-relaxed">{perk.desc}</p>
                </MagicCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Brand Values ────────────────────────────────────────── */
function AboutSection() {
  const values = [
    { icon: Music, label: 'Culture', desc: "L'Ivoire au cœur de chaque note." },
    { icon: Users, label: 'Communauté', desc: 'Réunir ceux qui nous ressemblent.' },
    { icon: Star, label: 'Excellence', desc: 'Chaque édition dépasse la précédente.' },
    { icon: Flame, label: 'Passion', desc: "Une flamme qui ne s'éteint jamais." },
  ];

  return (
    <section className="py-36 md:py-40 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 xl:gap-28 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-primary text-xs font-black uppercase tracking-[0.3em]">À Propos</span>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase leading-[1.1] mt-4 mb-6">
                Plus qu'une<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">soirée.</span><br />
                Une culture.
              </h2>
              <p className="text-white/50 text-lg leading-relaxed">
                Ivoire Production est née d'une ambition simple : créer le point de ralliement de la communauté afro-urbaine de Montréal. Depuis 2023, chaque événement raconte une histoire. Chaque soir est une célébration.
              </p>
            </div>
            <Link to="/about" className="inline-flex items-center gap-3 border border-white/10 text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:border-primary hover:text-primary transition-all">
              Notre histoire <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/[0.03] border border-white/5 rounded-2xl p-8 hover:border-primary/20 hover:bg-primary/5 transition-all duration-300 group"
              >
                <v.icon className="w-8 h-8 text-primary/70 group-hover:text-primary transition-colors mb-4" strokeWidth={1.5} />
                <h4 className="font-display font-black uppercase text-lg text-white group-hover:text-primary transition-colors">{v.label}</h4>
                <p className="text-white/40 text-sm mt-1">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-28 grid grid-cols-3 gap-0 border border-white/5 rounded-3xl overflow-hidden">
          {[
            { num: '7+', label: 'Événements', icon: Calendar },
            { num: '2k+', label: 'Participants', icon: Users },
            { num: '100%', label: 'Montréal', icon: MapPin },
          ].map((stat, i) => (
            <div key={i} className={`p-8 md:p-10 text-center flex flex-col items-center gap-2 ${i < 2 ? 'border-r border-white/5' : ''} hover:bg-white/[0.03] transition-colors`}>
              <stat.icon className="w-5 h-5 text-primary/60 mb-1" strokeWidth={1.5} />
              <span className="text-3xl md:text-5xl font-display font-black text-white">{stat.num}</span>
              <span className="text-[10px] text-primary uppercase tracking-[0.25em] font-black">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Sticky Mobile CTA ───────────────────────────────────── */
function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const h = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:hidden"
        >
          <div className="flex gap-3">
            <a
              href="https://www.tixtree.com/o/ivoireproduction"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-primary text-white text-center py-4 rounded-2xl font-black uppercase tracking-widest shadow-[0_10px_40px_-10px_rgba(255,82,27,0.8)] flex items-center justify-center gap-2 text-xs"
            >
              <Ticket className="w-4 h-4" /> Billets
            </a>
            <Link
              to="/vip"
              className="flex-1 bg-white/10 backdrop-blur-sm text-white text-center py-4 rounded-2xl font-black uppercase tracking-widest border border-white/10 flex items-center justify-center gap-2 text-xs"
            >
              <GlassWater className="w-4 h-4" /> VIP
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Hero Section ────────────────────────────────────────── */
/* ─── Hero Section (Independence Commemorative) ─────────── */
function HeroSection({ nextEvent }: { nextEvent?: Event }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const currentYear = new Date().getFullYear();
  const yearsOfIndependence = currentYear - 1960;

  const barSlots = [
    { label: "Concerts Afro-Urbains", type: "text" },
    { label: "Expériences VIP", type: "text" },
    { label: "Compte à Rebours", type: "countdown" },
    { label: "Montréal Nightlife", type: "text" },
    { label: "Réserver", type: "cta" },
  ];

  return (
    <section ref={ref} className="relative w-full min-h-screen flex flex-col items-center justify-between z-10 bg-black overflow-hidden">
      {/* Background "1960" Watermark */}
      <motion.div 
        style={{ opacity: 0.05, y }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
        <span className="font-display text-[45vw] text-ivory font-black leading-none tracking-tighter">
          1960
        </span>
      </motion.div>

      {/* Hero Content (Center) */}
      <div className="flex-1 w-full flex flex-col items-center justify-center px-4 md:px-8 pt-32 md:pt-48 relative z-10">
        <motion.div 
          style={{ opacity }}
          className="w-full max-w-[1700px] flex flex-col items-center"
        >
          {/* Independence Anniversary Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8 flex items-center gap-3 px-6 py-2 bg-ivory/5 border border-ivory/10 rounded-full backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <span className="text-terracotta font-display text-4xl md:text-5xl font-black">{yearsOfIndependence}</span>
              <span className="text-white/40 font-black uppercase tracking-[0.4em] text-[10px]">Anniversaire</span>
            </div>
          </motion.div>

          {/* Headline - Total Focal Point */}
          <div className="relative text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center"
            >
              <h1 className="font-display text-[60px] sm:text-[100px] lg:text-[150px] text-ivory leading-[0.8] font-black uppercase tracking-tighter">
                Soirée d'indépendance
              </h1>
              <h2 className="font-display text-6xl sm:text-8xl lg:text-[140px] text-terracotta leading-[0.8] font-black uppercase tracking-tight mt-4">
                de la CIV
              </h2>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* High-Fidelity 5-Slot Bottom Bar */}
      <div className="w-full relative z-20 px-4 pb-8 md:px-0 md:pb-0">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="w-full max-w-[1800px] mx-auto bg-onyx/40 backdrop-blur-2xl border-t border-white/5 grid grid-cols-1 md:grid-cols-5"
        >
          {barSlots.map((slot, i) => (
            <div 
              key={slot.label} 
              className={`
                flex flex-col items-center justify-center p-8 border-b md:border-b-0 md:border-r border-white/5 last:border-0
                ${slot.type === 'cta' ? 'bg-terracotta text-white' : 'hover:bg-white/5 transition-colors'}
              `}
            >
              {slot.type === 'text' && (
                <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em] text-center">
                  {slot.label}
                </span>
              )}

              {slot.type === 'countdown' && (
                <div className="flex flex-col items-center gap-1">
                  <span className="text-terracotta/50 text-[8px] font-black uppercase tracking-[0.4em] mb-1">Compte à Rebours</span>
                  <AnimatedNumberCountdown endDate={new Date("2026-08-07T00:00:00")} theme="minimal" />
                </div>
              )}

              {slot.type === 'cta' && (
                <a 
                  href="https://www.tixtree.com/o/ivoireproduction"
                  className="flex items-center gap-3 font-black uppercase tracking-[0.4em] text-[12px] group"
                >
                  <Ticket className="w-5 h-5" /> 
                  {slot.label}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Main Page ───────────────────────────────────────────── */
export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setEvents(staticEvents);
    setLoading(false);
  }, []);

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }}
        className="font-display text-3xl text-primary tracking-widest uppercase">Ivoire...</motion.div>
    </div>
  );

  const upcomingEvents = events.filter(e => e.status === 'upcoming');
  const featuredEvent = upcomingEvents.find(e => e.id === 'independence-day-2026') || upcomingEvents[0];
  const secondaryEvents = upcomingEvents.filter(e => e.id !== featuredEvent?.id).slice(0, 2);
  const allUpcoming = upcomingEvents;

  return (
    <main className="relative overflow-x-hidden">
      <StickyCTA />

      {/* 1. Hero */}
      <HeroSection nextEvent={featuredEvent} />

      {/* 2. Ticker */}
      <Ticker />

      {/* 2b. Credibility Band */}
      <section className="py-16 px-6 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {[
              { num: '450+', label: 'Billets vendus', icon: Ticket },
              { num: '7', label: 'Éditions réussies', icon: Star },
              { num: '2K+', label: 'Participants', icon: Users },
              { num: '100%', label: 'Montréal', icon: MapPin },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col items-center gap-1"
              >
                <stat.icon className="w-5 h-5 text-primary/60 mb-1" strokeWidth={1.5} />
                <span className="text-2xl md:text-3xl font-display font-black text-white">{stat.num}</span>
                <span className="text-[10px] text-primary uppercase tracking-[0.2em] font-black">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Events Grid */}
      <section className="py-36 md:py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-3">À Venir</span>
              <h2 className="text-4xl md:text-5xl font-display font-black uppercase leading-tight">
                Prochains<br />Événements
              </h2>
            </div>
            <Link to="/events" className="hidden sm:flex items-center gap-2 text-white/40 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors">
              Tous les événements <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {featuredEvent && (
            <div className="mb-10">
              <EventCardHome event={featuredEvent} featured />
            </div>
          )}

          {secondaryEvents.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {secondaryEvents.map(e => <EventCardHome key={e.id} event={e} />)}
            </div>
          )}

          <div className="sm:hidden flex justify-center">
            <Link to="/events" className="flex items-center gap-2 text-white/40 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors">
              Tous les événements <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Concert Listing */}
      <section className="py-32 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-primary text-xs font-black uppercase tracking-[0.3em] shrink-0">Session 2026</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>

          <div className="space-y-4">
            {allUpcoming.map((event, i) => (
              <ConcertRow key={event.id} event={event} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/events" className="inline-flex items-center gap-3 bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-primary/5 text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter transition-all">
              Voir le programme complet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. About + Values + Stats */}
      <AboutSection />



      {/* 5b. Galerie Teaser */}
      <section className="py-36 md:py-40 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-14">
            <div>
              <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-2">Preuve sociale</span>
              <h2 className="text-4xl md:text-5xl font-display font-black uppercase">Les éditions<br />passées</h2>
            </div>
            <Link to="/gallery" className="hidden sm:flex items-center gap-2 text-white/40 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors">
              Voir la galerie <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {staticEvents.filter(e => e.status === 'past').slice(0, 4).map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={`relative overflow-hidden rounded-2xl group ${i === 0 ? 'md:col-span-2 md:row-span-2 aspect-square' : 'aspect-square'}`}
              >
                <img src={e.image_url} alt={e.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-black text-sm uppercase truncate">{e.title}</p>
                  <p className="text-white/40 text-xs">{new Date(e.date).getFullYear()}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link to="/gallery" className="text-white/40 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
              Voir toute la galerie <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <TestimonialsSection />

      {/* 7. VIP Section */}
      <VIPSection />

      {/* 8. Globe / Impact */}
      <section className="py-36 md:py-40 relative overflow-hidden border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(255,82,27,0.08),_transparent)] blur-2xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row min-h-[500px] items-center gap-12">
            <div className="flex-1 flex flex-col justify-center">
              <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-6">Notre impact</span>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase leading-[1.1] mb-6">
                Impact à<br /><span className="text-gradient">Montréal</span>
              </h2>
              <p className="text-white/50 max-w-md leading-relaxed mb-10 text-lg">
                Ancrée au cœur de la métropole québécoise, Ivoire Production rassemble la communauté autour d'événements d'exception célébrant la culture afro-urbaine.
              </p>
              <div className="flex items-center gap-8">
                {[{ n: '7+', l: 'Événements' }, { n: '2K+', l: 'Participants' }, { n: '100%', l: 'Montréal' }].map((s, i, arr) => (
                  <div key={s.l} className="flex items-center gap-8">
                    <div>
                      <p className="text-3xl lg:text-5xl font-display font-black text-white">{s.n}</p>
                      <p className="text-[10px] text-primary uppercase tracking-widest font-black mt-1">{s.l}</p>
                    </div>
                    {i < arr.length - 1 && <div className="w-px h-12 bg-white/10" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center min-h-[400px]">
              <InteractiveGlobe size={500} />
            </div>
          </div>
        </div>
      </section>

      {/* 8b. Urgency Block */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary/8 border border-primary/25 rounded-3xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <Flame className="w-8 h-8 text-primary animate-pulse shrink-0" />
              <div>
                <p className="font-display font-black text-xl uppercase text-white">Capacité limitée</p>
                <p className="text-white/50 text-sm">Chaque édition se vend à guichet fermé. Les billets VIP partent en premier.</p>
              </div>
            </div>
            <Link
              to="/events"
              className="bg-primary text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,82,27,0.4)] shrink-0 flex items-center gap-2"
            >
              <Ticket className="w-4 h-4" /> Voir les billets
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 8c. Ticket Pricing Block */}
      <section className="py-32 md:py-40 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-3">Billetterie</span>
            <h2 className="text-4xl md:text-5xl font-display font-black uppercase">Choisissez<br />votre accès</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Ticket, label: 'Général', price: '30$', desc: 'Accès complet, plancher de danse, bar.',
                perks: ['Entrée standard', 'Plancher de danse', 'Bar accessible'],
                cta: 'Réserver', highlight: false,
              },
              {
                icon: Crown, label: 'VIP', price: '200$', desc: 'Zone exclusive, service aux tables, hôte dédié.',
                perks: ['Entrée prioritaire', 'Zone VIP exclusive', 'Service bouteille inclus', 'Hôte personnel'],
                cta: 'Réserver VIP', highlight: true, badge: 'Meilleure expérience',
              },
              {
                icon: Users, label: 'Pack Groupe', price: 'Sur devis', desc: 'Pour 5+ personnes avec table privée.',
                perks: ['Table privée', 'Service dédié', 'Bouteilles négociées', 'Accès VIP pour tous'],
                cta: 'Demander un devis', highlight: false,
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-3xl border p-7 flex flex-col gap-5 ${
                  t.highlight ? 'border-primary bg-primary/5 shadow-[0_0_40px_-10px_rgba(255,82,27,0.4)]' : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                {t.badge && <span className="absolute -top-3 left-6 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">{t.badge}</span>}
                <t.icon className={`w-7 h-7 ${t.highlight ? 'text-primary' : 'text-white/40'}`} strokeWidth={1.5} />
                <div>
                  <p className={`text-xs font-black uppercase tracking-[0.25em] mb-1 ${t.highlight ? 'text-primary' : 'text-white/40'}`}>{t.label}</p>
                  <p className="text-3xl font-display font-black text-white">{t.price}</p>
                  <p className="text-white/40 text-sm mt-1">{t.desc}</p>
                </div>
                <ul className="space-y-2 flex-1">
                  {t.perks.map((p, j) => <li key={j} className="flex items-center gap-2.5 text-sm text-white/60"><Check className={`w-4 h-4 shrink-0 ${t.highlight ? 'text-primary' : 'text-white/20'}`} />{p}</li>)}
                </ul>
                <Link
                  to={i === 2 ? '/vip' : '/events'}
                  className={`w-full py-4 rounded-2xl font-black uppercase tracking-tighter text-sm text-center flex items-center justify-center gap-2 transition-all hover:scale-[1.02] ${
                    t.highlight ? 'bg-primary text-white shadow-[0_0_20px_rgba(255,82,27,0.3)]' : 'bg-white/8 border border-white/15 text-white hover:bg-white/15'
                  }`}
                >
                  {t.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter */}
      <NewsletterSection />
    </main>
  );
}
