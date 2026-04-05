import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar, MapPin, Clock, Music, Shield, Info, Check,
  ArrowRight, Loader2, ChevronDown, Ticket, GlassWater,
  Users, Star, ExternalLink, Share2, Instagram, Flame,
  Crown, CheckCircle2, AlertCircle, Car, Shirt, QrCode, Phone
} from 'lucide-react';
import { Event } from '../types';
import { events as staticEvents } from '../data/events';
import BackButton from '../components/BackButton';

/* ─── Ticket type card ──────────────────────────────────────── */
interface TicketType {
  id: string;
  label: string;
  price: number;
  originalPrice?: number;
  description: string;
  perks: string[];
  badge?: string;
  highlight?: boolean;
  url: string;
}

function TicketCard({ ticket }: { ticket: TicketType }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`relative rounded-3xl border p-6 flex flex-col gap-5 transition-all duration-300 ${
        ticket.highlight
          ? 'border-primary bg-primary/5 shadow-[0_0_40px_-10px_rgba(255,82,27,0.4)]'
          : 'border-white/10 bg-white/[0.03] hover:border-white/20'
      }`}
    >
      {ticket.badge && (
        <span className="absolute -top-3 left-6 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
          {ticket.badge}
        </span>
      )}
      <div>
        <div className="flex items-center gap-2 mb-1">
          {ticket.highlight ? (
            <Crown className="w-4 h-4 text-primary" />
          ) : (
            <Ticket className="w-4 h-4 text-white/40" />
          )}
          <span className={`text-xs font-black uppercase tracking-[0.25em] ${ticket.highlight ? 'text-primary' : 'text-white/50'}`}>
            {ticket.label}
          </span>
        </div>
        <div className="flex items-end gap-2">
          <span className={`text-4xl font-display font-black ${ticket.highlight ? 'text-white' : 'text-white'}`}>
            {ticket.price}$
          </span>
          {ticket.originalPrice && (
            <span className="text-white/30 line-through text-lg mb-1">{ticket.originalPrice}$</span>
          )}
        </div>
        <p className="text-white/40 text-sm mt-1">{ticket.description}</p>
      </div>

      <ul className="space-y-2 flex-1">
        {ticket.perks.map((perk, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-white/70">
            <Check className={`w-4 h-4 shrink-0 mt-0.5 ${ticket.highlight ? 'text-primary' : 'text-white/30'}`} />
            {perk}
          </li>
        ))}
      </ul>

      <a
        href={ticket.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full py-4 rounded-2xl font-black uppercase tracking-tighter text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] ${
          ticket.highlight
            ? 'bg-primary text-white shadow-[0_0_30px_rgba(255,82,27,0.4)] hover:bg-primary/90'
            : 'bg-white/8 border border-white/10 text-white hover:bg-white/15'
        }`}
      >
        <Ticket className="w-4 h-4" /> Réserver — {ticket.price}$
      </a>
    </motion.div>
  );
}

/* ─── FAQ Accordion ─────────────────────────────────────────── */
interface FAQItem { q: string; a: string; }

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
            open === i ? 'border-primary/30 bg-primary/3' : 'border-white/8 bg-white/[0.02]'
          }`}
        >
          <button
            className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-bold text-white text-sm md:text-base">{item.q}</span>
            <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-5 text-white/50 text-sm leading-relaxed">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ─── Promo Code ─────────────────────────────────────────────── */
function PromoCode({ eventUrl }: { eventUrl: string }) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  const handleCheck = () => {
    // Mock validation — in production, call /api/promo
    if (code.toUpperCase() === 'IVOIRE10' || code.toUpperCase() === 'VIP2026') {
      setStatus('valid');
    } else {
      setStatus('invalid');
    }
  };

  return (
    <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-3">Code promotionnel</p>
      <div className="flex gap-3">
        <input
          type="text"
          value={code}
          onChange={e => { setCode(e.target.value); setStatus('idle'); }}
          placeholder="Ex: IVOIRE10"
          className="flex-1 bg-black border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder-white/20 uppercase"
        />
        <button
          onClick={handleCheck}
          className="bg-white/10 hover:bg-white/15 text-white px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-colors"
        >
          Valider
        </button>
      </div>
      {status === 'valid' && (
        <p className="text-green-400 text-xs mt-2 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" /> Code valide ! La réduction sera appliquée à la caisse.
        </p>
      )}
      {status === 'invalid' && (
        <p className="text-red-400 text-xs mt-2 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5" /> Code invalide ou expiré.
        </p>
      )}
    </div>
  );
}

/* ─── Share bar ──────────────────────────────────────────────── */
function ShareBar({ event }: { event: Event }) {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;

  const copy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const igText = encodeURIComponent(`🔥 ${event.title} — ${event.city}\n📅 ${new Date(event.date).toLocaleDateString('fr-CA')}\n🎫 Billets: `);

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-xs text-white/30 font-black uppercase tracking-widest">Partager :</span>
      <button
        onClick={copy}
        className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 px-4 py-2 rounded-full text-xs font-bold text-white/60 hover:text-white transition-all"
      >
        <Share2 className="w-3.5 h-3.5" />
        {copied ? 'Copié !' : 'Lien'}
      </button>
      <a
        href={`https://www.instagram.com/share?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/20 hover:border-purple-500/40 px-4 py-2 rounded-full text-xs font-bold text-white/60 hover:text-white transition-all"
      >
        <Instagram className="w-3.5 h-3.5" /> Instagram
      </a>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────── */
export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const ticketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const foundEvent = staticEvents.find(e => e.id === id);
    if (foundEvent) setEvent(foundEvent);
    setLoading(false);
  }, [id]);

  const getBgImage = (eventId: string, defaultUrl: string) => {
    const map: Record<string, string> = {
      'day-party-semester-2026': '/assets/images/bg_dp1.png',
      'all-white-day-party-2026': '/assets/images/bg_dp2.png',
      'jersey-day-party-2026': '/assets/images/bg_dp3.png',
    };
    return map[eventId] || defaultUrl;
  };

  const getTickets = (event: Event): TicketType[] => {
    const base = 'https://www.tixtree.com/o/ivoireproduction';
    const dayParty = 'https://www.tixtree.com/e/1st-day-party-3e87f393f4b8';
    const url = event.id === 'day-party-semester-2026' ? dayParty : base;

    return [
      {
        id: 'ga',
        label: 'Accès Général',
        price: event.price_ga,
        description: 'Accès complet à l\'événement. Plancher de danse inclus.',
        perks: ['Accès complet à l\'événement', 'Plancher de danse', 'Bar accessible', 'Photo booth'],
        url,
      },
      {
        id: 'vip',
        label: 'Billet VIP',
        price: event.price_vip,
        description: 'Accès prioritaire + espace VIP dédié avec service.',
        perks: ['Entrée prioritaire sans file', 'Espace VIP dédié', 'Service aux tables inclus', '1 bouteille offerte (table 4+)', 'Hôte personnel'],
        badge: 'Recommandé',
        highlight: true,
        url,
      },
      {
        id: 'pack',
        label: 'Pack Groupe',
        price: Math.round(event.price_ga * 4 * 0.85),
        originalPrice: event.price_ga * 4,
        description: 'Pour 4 personnes. Économisez 15% sur le tarif standard.',
        perks: ['4 billets GA inclus', '15% de réduction', 'Entrée groupée organisée', 'Accès bar prioritaire'],
        badge: '-15%',
        url,
      },
    ];
  };

  const getFAQ = (event: Event): FAQItem[] => [
    {
      q: 'Puis-je obtenir un remboursement ?',
      a: 'Les billets sont non remboursables. En cas d\'impossibilité, vous pouvez transférer votre billet à une autre personne jusqu\'à 48h avant l\'événement en nous contactant par email. En cas d\'annulation par l\'organisateur, un remboursement complet est émis.',
    },
    {
      q: 'Comment fonctionne l\'entrée avec mon billet ?',
      a: 'Un QR code vous sera envoyé par email après achat. Présentez-le à l\'entrée sur votre téléphone ou imprimé. Assurez-vous d\'avoir une pièce d\'identité avec photo correspondant au nom du billet.',
    },
    {
      q: 'Quel est le dress code ?',
      a: event.id === 'all-white-day-party-2026'
        ? 'Dress code STRICT : Tout en blanc. Toute personne ne respectant pas ce code se verra refuser l\'entrée sans remboursement.'
        : event.id === 'jersey-day-party-2026'
        ? 'Dress code STRICT : Port d\'un maillot ou jersey de sport obligatoire. Soyez créatifs !'
        : 'Tenue soignée requise. Pas de survêtements, casquettes ou tenues trop décontractées. L\'entrée peut être refusée à la discrétion de la sécurité.',
    },
    {
      q: 'À quelle heure dois-je arriver pour éviter la file ?',
      a: 'Nous recommandons d\'arriver dans la première heure d\'ouverture. Les billets VIP bénéficient d\'une entrée prioritaire sans file à tout moment.',
    },
    {
      q: 'L\'événement est-il accessible aux personnes à mobilité réduite ?',
      a: 'Oui, le lieu est accessible. Veuillez nous contacter à l\'avance à info@ivoireproduction.ca pour que nous puissions vous préparer un accueil adapté.',
    },
  ];

  const getPastedEvents = () => staticEvents.filter(e => e.status === 'past').slice(0, 6);

  const scrollToTickets = () => {
    ticketRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <Loader2 className="w-12 h-12 text-primary animate-spin" />
      <div className="font-display text-2xl animate-pulse uppercase tracking-widest">Chargement...</div>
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

  const tickets = getTickets(event);
  const faq = getFAQ(event);
  const pastEvents = getPastedEvents();
  const isUpcoming = event.status === 'upcoming';
  const dateObj = new Date(event.date);
  const bgImage = getBgImage(event.id, event.image_url);

  return (
    <main className="pb-32">

      {/* ── 1. Hero ──────────────────────────────── */}
      <section className="relative h-[92vh] w-full overflow-hidden flex items-end pb-16">
        {/* Back */}
        <div className="absolute top-24 left-6 z-20">
          <BackButton to="/events" />
        </div>

        {/* Urgency badge */}
        {isUpcoming && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute top-24 md:top-28 right-6 z-20 flex items-center gap-2 bg-primary/90 backdrop-blur-sm text-white px-5 py-2.5 rounded-full shadow-[0_0_20px_rgba(255,82,27,0.5)]"
          >
            <Flame className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.15em]">Capacité limitée</span>
          </motion.div>
        )}

        {/* Background */}
        <div className="absolute inset-0 bg-black overflow-hidden">
          <img
            src={bgImage}
            alt={event.title}
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-black/40" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
            <span className="text-primary font-black uppercase tracking-[0.3em] text-sm mb-4 block">
              {dateObj.toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-[0.9] mb-6 tracking-tighter">
              {event.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-white/70 font-medium text-sm mb-8">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> {event.location}, {event.city}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                {dateObj.toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' })} — 02:00
              </div>
              {event.id.includes('white') && (
                <div className="flex items-center gap-2">
                  <Shirt className="w-4 h-4 text-primary" /> Dress code : Tout en blanc
                </div>
              )}
              {event.id.includes('jersey') && (
                <div className="flex items-center gap-2">
                  <Shirt className="w-4 h-4 text-primary" /> Dress code : Jersey obligatoire
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={scrollToTickets}
                className="bg-primary text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,82,27,0.4)] flex items-center gap-2"
              >
                <Ticket className="w-4 h-4" /> Acheter mon billet
              </button>
              <Link
                to="/vip"
                className="border border-white/15 bg-white/5 backdrop-blur-sm text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <Crown className="w-4 h-4" /> Table VIP
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. Main Content Grid ─────────────────── */}
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_380px] gap-16 mt-16">

        {/* ── Left column ── */}
        <div className="space-y-20">

          {/* Experience */}
          <section>
            <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-6">Ce que vous allez vivre</h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10 whitespace-pre-line">{event.description}</p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Music, title: 'Musique', desc: 'Afro, Coupé-Décalé, Amapiano, Afrobeats — les meilleurs DJs de Montréal.' },
                { icon: Users, title: 'Public', desc: 'La communauté ivoirienne et afro-urbaine de Montréal réunie.' },
                { icon: Star, title: 'Ambiance', desc: 'Scénographie premium, lumières, décors et atmosphère électrique.' },
              ].map((card, i) => (
                <div key={i} className="glass p-6 rounded-3xl hover:border-primary/20 transition-colors group">
                  <card.icon className="w-7 h-7 text-primary mb-4" strokeWidth={1.5} />
                  <h3 className="font-display font-black uppercase text-base mb-2 group-hover:text-primary transition-colors">{card.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Dress code & Rules */}
          <section>
            <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-6">Règlement & Dress Code</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass p-6 rounded-3xl border-primary/10">
                <Shirt className="w-7 h-7 text-primary mb-4" strokeWidth={1.5} />
                <h3 className="font-display font-black uppercase text-base mb-3">Dress Code</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {event.id === 'all-white-day-party-2026'
                    ? '🤍 BLANC STRICT. Toute tenue non blanche = refus d\'entrée sans remboursement.'
                    : event.id === 'jersey-day-party-2026'
                    ? '👕 JERSEY OBLIGATOIRE. Sortez vos plus beaux maillots de sport !'
                    : 'Tenue soignée exigée. Pas de survêtements ni de vêtements déchirés. Discrétion de la sécurité.'}
                </p>
              </div>
              <div className="glass p-6 rounded-3xl">
                <Shield className="w-7 h-7 text-primary mb-4" strokeWidth={1.5} />
                <h3 className="font-display font-black uppercase text-base mb-3">Règles</h3>
                <ul className="text-white/50 text-sm space-y-1.5">
                  <li className="flex gap-2"><Check className="w-4 h-4 text-primary/60 shrink-0 mt-0.5" /> 18+ avec pièce d'identité valide</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-primary/60 shrink-0 mt-0.5" /> Fouille de sécurité à l'entrée</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-primary/60 shrink-0 mt-0.5" /> Tolérance zéro violence</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 text-primary/60 shrink-0 mt-0.5" /> Consommation responsable</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Practical Info */}
          <section>
            <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-6">Infos Pratiques</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(event.location + ', ' + event.city)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-6 rounded-3xl hover:border-primary/30 transition-all group flex gap-4 items-start"
              >
                <MapPin className="w-7 h-7 text-primary shrink-0 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display font-black uppercase text-sm mb-1">Adresse</h3>
                  <p className="text-white/50 text-sm">{event.location}</p>
                  <p className="text-white/30 text-sm">{event.city}</p>
                  <span className="text-primary text-xs font-bold flex items-center gap-1 mt-2">
                    Ouvrir dans Maps <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>

              <div className="glass p-6 rounded-3xl flex gap-4 items-start">
                <Clock className="w-7 h-7 text-primary shrink-0" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display font-black uppercase text-sm mb-1">Horaires</h3>
                  <p className="text-white/50 text-sm">
                    Ouverture des portes : {dateObj.toLocaleTimeString('fr-CA', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="text-white/30 text-sm">Clôture : 02h00</p>
                </div>
              </div>

              <div className="glass p-6 rounded-3xl flex gap-4 items-start">
                <Car className="w-7 h-7 text-primary shrink-0" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display font-black uppercase text-sm mb-1">Stationnement</h3>
                  <p className="text-white/50 text-sm">Stationnements payants disponibles à proximité. Nous recommandons Bixi ou le transport en commun.</p>
                </div>
              </div>

              <div className="glass p-6 rounded-3xl flex gap-4 items-start">
                <QrCode className="w-7 h-7 text-primary shrink-0" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display font-black uppercase text-sm mb-1">Accès</h3>
                  <p className="text-white/50 text-sm">QR code envoyé par email après achat. Présenter sur téléphone ou imprimé avec pièce d'identité.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Past Gallery */}
          {pastEvents.length > 0 && (
            <section>
              <div className="flex items-end justify-between mb-6">
                <h2 className="text-3xl md:text-4xl font-display font-black uppercase">Éditions Passées</h2>
                <Link to="/gallery" className="text-white/40 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors flex items-center gap-1">
                  Galerie <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-white/40 text-sm mb-6">Voici le niveau d'ambiance que vous pouvez attendre.</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {pastEvents.map((pe, i) => (
                  <div key={pe.id} className="relative aspect-square rounded-2xl overflow-hidden group">
                    <img
                      src={pe.image_url}
                      alt={pe.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent">
                      <p className="text-white text-xs font-black uppercase truncate">{pe.title}</p>
                      <p className="text-white/40 text-[10px]">{new Date(pe.date).getFullYear()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* FAQ */}
          <section>
            <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-6">Questions Fréquentes</h2>
            <FAQAccordion items={faq} />
            <div className="mt-6 flex items-center gap-3 text-white/30 text-sm">
              <Phone className="w-4 h-4" />
              <span>Autre question ? <a href="mailto:info@ivoireproduction.ca" className="text-primary hover:underline">info@ivoireproduction.ca</a></span>
            </div>
          </section>

          {/* Final CTA */}
          <section className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-[2rem] p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,82,27,0.08),_transparent)] pointer-events-none" />
            <Flame className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
            <h3 className="text-3xl md:text-4xl font-display font-black uppercase mb-4">
              Ne manquez pas votre accès
            </h3>
            <p className="text-white/50 mb-8 max-w-md mx-auto">
              Capacité strictement limitée. Les billets partent vite &mdash; agissez maintenant pour garantir votre place.
            </p>
            <button
              onClick={scrollToTickets}
              className="bg-primary text-white px-12 py-5 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,82,27,0.4)] inline-flex items-center gap-2"
            >
              <Ticket className="w-5 h-5" /> Réserver maintenant — Dernières places
            </button>
          </section>

          {/* Share */}
          <ShareBar event={event} />
        </div>

        {/* ── Right Sidebar (Sticky) ── */}
        <aside className="relative">
          <div className="sticky top-28 space-y-5" ref={ticketRef}>

            {/* Quick info pill */}
            <div className="flex gap-3 flex-wrap">
              <span className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest text-white/60 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                {dateObj.toLocaleDateString('fr-CA', { day: '2-digit', month: 'short' })}
              </span>
              <span className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest text-white/60 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" /> Montréal
              </span>
              {isUpcoming && (
                <span className="bg-primary/15 border border-primary/30 text-primary rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" /> Billets disponibles
                </span>
              )}
            </div>

            {/* Ticket cards */}
            <div className="space-y-4">
              <h3 className="text-lg font-display font-black uppercase tracking-tight">Choisissez votre accès</h3>
              {tickets.map(t => <TicketCard key={t.id} ticket={t} />)}
            </div>

            {/* Promo code */}
            <PromoCode eventUrl={tickets[0].url} />

            {/* VIP table CTA */}
            <div className="glass p-6 rounded-3xl text-center border-primary/10">
              <Crown className="w-8 h-8 text-primary mx-auto mb-3" strokeWidth={1.5} />
              <h4 className="text-base font-display font-black uppercase mb-2">Tables & Groupes</h4>
              <p className="text-white/40 text-sm mb-4">Pour 5+ personnes avec service bouteille dédié.</p>
              <Link
                to="/vip"
                className="w-full bg-white/8 border border-white/15 text-white px-6 py-3 rounded-2xl font-black uppercase tracking-tighter text-sm hover:bg-white/15 transition-colors flex items-center justify-center gap-2"
              >
                Demande de table <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* ── Sticky Mobile CTA ─────────────────────── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-black via-black/90 to-transparent">
        <div className="flex gap-3">
          <a
            href={tickets[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-[2] bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-tighter text-sm shadow-[0_0_30px_rgba(255,82,27,0.5)] flex items-center justify-center gap-2"
          >
            <Ticket className="w-4 h-4" /> Billets dès {event.price_ga}$
          </a>
          <Link
            to="/vip"
            className="flex-1 bg-white/10 border border-white/15 text-white py-4 rounded-2xl font-black uppercase tracking-tighter text-sm flex items-center justify-center gap-2"
          >
            <Crown className="w-4 h-4" /> VIP
          </Link>
        </div>
      </div>
    </main>
  );
}
