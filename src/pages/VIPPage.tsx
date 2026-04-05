import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, Star, Users, GlassWater, Crown, CheckCircle2,
  AlertCircle, Check, X, ChevronDown, ArrowRight, Flame, Phone
} from 'lucide-react';
import { Event } from '../types';
import { events as staticEvents } from '../data/events';
import BackButton from '../components/BackButton';
import { MagicCard } from '../components/ui/magic-card';

/* ─── Comparison Table ─────────────────────────────────────── */
const comparisonRows = [
  { label: 'Accès à l\'événement', ga: true, vip: true, table: true },
  { label: 'Plancher de danse', ga: true, vip: true, table: true },
  { label: 'Entrée prioritaire (sans file)', ga: false, vip: true, table: true },
  { label: 'Zone VIP réservée', ga: false, vip: true, table: true },
  { label: 'Hôte personnel dédié', ga: false, vip: false, table: true },
  { label: 'Service aux tables', ga: false, vip: true, table: true },
  { label: 'Bouteilles incluses', ga: false, vip: false, table: true },
  { label: 'Table privée', ga: false, vip: false, table: true },
  { label: 'Accès backstage', ga: false, vip: false, table: true },
  { label: 'Tarif', ga: 'Dès 30$', vip: 'Dès 200$', table: 'Sur devis' },
];

function ComparisonTable() {
  const Cell = ({ value }: { value: boolean | string }) => {
    if (typeof value === 'string') {
      return <span className="font-black text-white text-sm">{value}</span>;
    }
    return value
      ? <Check className="w-5 h-5 text-primary mx-auto" />
      : <X className="w-4 h-4 text-white/15 mx-auto" />;
  };

  return (
    <div className="overflow-x-auto rounded-3xl border border-white/10">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-white/40 w-1/2">Avantage</th>
            <th className="text-center px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-white/40">GA</th>
            <th className="text-center px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-primary">VIP</th>
            <th className="text-center px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-white/40">Table</th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row, i) => (
            <tr
              key={i}
              className={`border-b border-white/5 last:border-0 transition-colors hover:bg-white/[0.02] ${i === comparisonRows.length - 1 ? 'bg-white/[0.02]' : ''}`}
            >
              <td className="px-6 py-4 text-sm text-white/70 font-medium">{row.label}</td>
              <td className="px-6 py-4 text-center"><Cell value={row.ga} /></td>
              <td className="px-6 py-4 text-center bg-primary/[0.04]"><Cell value={row.vip} /></td>
              <td className="px-6 py-4 text-center"><Cell value={row.table} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─── FAQ Accordion ─────────────────────────────────────────── */
const vipFAQ = [
  {
    q: 'Quel est le délai de réponse pour une demande VIP ?',
    a: 'Notre équipe vous répond dans les 24 heures ouvrables. Pour les événements à forte demande, nous recommandons de soumettre votre demande au moins 7 jours avant la date de l\'événement.',
  },
  {
    q: 'Quelle est la politique d\'annulation pour les tables VIP ?',
    a: 'Les demandes peuvent être annulées jusqu\'à 72h avant l\'événement pour un remboursement complet. Passé ce délai, aucun remboursement ne sera accordé. Vous pouvez toutefois transférer votre réservation à une autre personne.',
  },
  {
    q: 'Combien de personnes peut accueillir une table ?',
    a: 'Nos tables accommodent de 5 à 15 personnes selon la configuration. Pour les groupes de plus de 15 personnes, nous proposons des sections privatisées avec un espace et un service entièrement dédiés.',
  },
  {
    q: 'Qu\'est-ce qui est inclus dans le service bouteille ?',
    a: 'Le service bouteille inclut votre sélection de spiritueux premium, les mixers, la glace, les verres et un hôte personnel pour la durée de la soirée. Les quantités varient selon le forfait choisi.',
  },
];

function FAQAccordion({ items }: { items: typeof vipFAQ }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${open === i ? 'border-primary/30 bg-primary/3' : 'border-white/8 bg-white/[0.02]'}`}>
          <button className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" onClick={() => setOpen(open === i ? null : i)}>
            <span className="font-bold text-white text-sm md:text-base">{item.q}</span>
            <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                <p className="px-6 pb-5 text-white/50 text-sm leading-relaxed">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ─── VIP Gallery ────────────────────────────────────────────── */
const vipGalleryImages = [
  { src: '/assets/images/1st_anniversary.jpg', label: '1er Anniversaire' },
  { src: '/assets/images/indep_2025.jpg', label: 'Independence Day 2024' },
  { src: '/assets/images/day_party2.jpg', label: 'Day Party 2' },
  { src: '/assets/images/day_party1.jpg', label: 'Day Party 1' },
  { src: '/assets/images/spring.jpg', label: 'Spring Break' },
  { src: '/assets/images/2-Aniv_chance.jpg', label: 'Big Birthday' },
];

/* ─── Main Component ─────────────────────────────────────────── */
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
      message: `Personnes: ${formData.get('guests')} | Budget: ${formData.get('budget')} | Message: ${formData.get('notes')}`,
      type: 'vip_request',
    };
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) setStatus('success');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  const inputClass = 'w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors text-white placeholder-white/20';
  const selectClass = 'w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors text-white appearance-none cursor-pointer';

  const SelectArrow = () => (
    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
      <ChevronDown className="w-5 h-5" />
    </div>
  );

  return (
    <main className="bg-black text-white min-h-screen">

      {/* ── Hero ────────────────────────────────── */}
      <section className="relative h-[92vh] flex items-center justify-center overflow-hidden">
        <div className="absolute top-24 left-6 z-20">
          <BackButton to="/" />
        </div>
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/bg_viptable.png" alt="VIP Tables" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Service Exclusif</span>
            <h1 className="text-6xl md:text-9xl font-display font-black uppercase leading-[0.9] mb-6 tracking-tighter">
              Tables<br /><span className="text-gradient">VIP</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
              Une expérience sur-mesure pour ceux qui ne font aucun compromis sur le standing.
            </p>
            <a href="#form" className="bg-primary text-white px-10 py-5 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,82,27,0.4)] inline-flex items-center gap-2">
              <Crown className="w-5 h-5" /> Soumettre ma demande
            </a>
          </motion.div>
        </div>
        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* ── VIP Perks ────────────────────────────── */}
      <section className="px-6 max-w-7xl mx-auto py-24">
        <div className="text-center mb-14">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Inclus dans votre expérience</span>
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase leading-tight">Ce que vous obtenez</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Crown, title: 'Accès Prioritaire', desc: 'Entrée sans file d\'attente avec accueil personnalisé dès votre arrivée.' },
            { icon: GlassWater, title: 'Service Bouteille', desc: 'Sélection premium avec hôte dédié à votre table tout au long de la soirée.' },
            { icon: Star, title: 'Zone Exclusive', desc: 'Espace VIP réservé avec vue sur scène, séparé du plancher général.' },
            { icon: Users, title: 'Groupes Bienvenus', desc: 'Tables de 5 à 30 personnes, entièrement personnalisables selon vos besoins.' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <MagicCard className="p-8 text-center group h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500">
                  <item.icon className="text-primary w-7 h-7 group-hover:text-white transition-colors" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-display font-black uppercase mb-3 tracking-tight group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </MagicCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Comparison Table ─────────────────────── */}
      <section className="px-6 max-w-5xl mx-auto pb-24">
        <div className="text-center mb-12">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Comparatif</span>
          <h2 className="text-4xl md:text-5xl font-display font-black uppercase">GA vs VIP vs Table</h2>
        </div>
        <ComparisonTable />
      </section>

      {/* ── VIP Gallery ──────────────────────────── */}
      <section className="pb-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Atmosphère</span>
          <h2 className="text-4xl md:text-5xl font-display font-black uppercase">L'Ambiance VIP</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {vipGalleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`relative overflow-hidden rounded-2xl group ${i === 0 ? 'col-span-2 aspect-[16/7]' : 'aspect-square'}`}
            >
              <img src={img.src} alt={img.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white font-black text-sm uppercase">{img.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── VIP Form ─────────────────────────────── */}
      <section id="form" className="px-6 max-w-3xl mx-auto pb-32">
        <div className="text-center mb-12">
          <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-4 block">Réservation</span>
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">Demande VIP</h2>
          <p className="text-white/50">Complétez ce formulaire. Notre équipe vous contacte sous 24h.</p>
        </div>

        {status === 'success' ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass p-12 rounded-[3rem] text-center space-y-6">
            <CheckCircle2 className="w-20 h-20 text-primary mx-auto" />
            <h3 className="text-3xl font-display font-black uppercase">Demande Envoyée !</h3>
            <p className="text-white/60">Notre équipe vous contactera sous 24h à l'adresse email fournie.</p>
            <button onClick={() => setStatus('idle')} className="text-primary font-bold uppercase tracking-widest text-sm hover:underline">
              Soumettre une autre demande
            </button>
          </motion.div>
        ) : (
          <form className="space-y-5" onSubmit={handleSubmit}>
            {status === 'error' && (
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3 text-red-400 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                Erreur lors de l'envoi. Réessayez ou contactez-nous directement.
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-5">
              <input type="text" name="firstname" required placeholder="Prénom *" className={inputClass} />
              <input type="text" name="lastname" required placeholder="Nom *" className={inputClass} />
            </div>
            <input type="email" name="email" required placeholder="Email *" className={inputClass} />
            <input type="tel" name="phone" required placeholder="Téléphone *" className={inputClass} />

            <div className="relative">
              <select name="event" required className={selectClass}>
                <option value="" className="bg-neutral-900">Sélectionner un événement *</option>
                {events.map(event => (
                  <option key={event.id} value={event.id} className="bg-neutral-900">
                    {event.title} — {new Date(event.date).toLocaleDateString('fr-CA', { day: 'numeric', month: 'long' })}
                  </option>
                ))}
              </select>
              <SelectArrow />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="relative">
                <select name="guests" required className={selectClass}>
                  <option value="" className="bg-neutral-900">Nombre de personnes *</option>
                  <option value="5-10" className="bg-neutral-900">5–10 personnes</option>
                  <option value="11-20" className="bg-neutral-900">11–20 personnes</option>
                  <option value="21-30" className="bg-neutral-900">21–30 personnes</option>
                  <option value="30+" className="bg-neutral-900">Plus de 30 personnes</option>
                </select>
                <SelectArrow />
              </div>
              <div className="relative">
                <select name="budget" required className={selectClass}>
                  <option value="" className="bg-neutral-900">Budget approximatif *</option>
                  <option value="500-1000" className="bg-neutral-900">500$ – 1 000$</option>
                  <option value="1000-2500" className="bg-neutral-900">1 000$ – 2 500$</option>
                  <option value="2500-5000" className="bg-neutral-900">2 500$ – 5 000$</option>
                  <option value="5000+" className="bg-neutral-900">5 000$+</option>
                </select>
                <SelectArrow />
              </div>
            </div>

            <textarea
              name="notes"
              rows={4}
              placeholder="Détails supplémentaires (occasions spéciales, demandes particulières...)"
              className={`${inputClass} resize-none`}
            />

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-primary hover:bg-primary/90 text-white py-5 rounded-2xl font-display font-black uppercase tracking-tighter text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              <Crown className="w-5 h-5" />
              {status === 'loading' ? 'Envoi en cours...' : 'Soumettre ma demande VIP'}
            </button>
            <p className="text-center text-white/30 text-xs">Réponse garantie sous 24h · info@ivoireproduction.ca</p>
          </form>
        )}
      </section>

      {/* ── VIP FAQ ──────────────────────────────── */}
      <section className="px-6 max-w-3xl mx-auto pb-32">
        <div className="text-center mb-10">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Questions</span>
          <h2 className="text-3xl md:text-4xl font-display font-black uppercase">FAQ VIP</h2>
        </div>
        <FAQAccordion items={vipFAQ} />
        <div className="mt-8 text-center">
          <p className="text-white/30 text-sm flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" />
            Autre question ? <a href="mailto:info@ivoireproduction.ca" className="text-primary hover:underline ml-1">info@ivoireproduction.ca</a>
          </p>
        </div>
      </section>
    </main>
  );
}
