import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, ArrowRight, Users, Globe, Zap, Crown, Star } from 'lucide-react';
import BackButton from '../components/BackButton';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const packages = [
  {
    tier: 'Bronze',
    price: 'Dès 500$',
    color: 'border-orange-700/40 bg-orange-900/5',
    accent: 'text-orange-400',
    icon: Star,
    perks: [
      'Logo sur les visuels de l\'événement',
      'Mention sur les réseaux sociaux (2 posts)',
      '4 billets GA offerts',
      'Certificat de partenariat',
    ],
  },
  {
    tier: 'Silver',
    price: 'Dès 1 500$',
    color: 'border-slate-400/30 bg-slate-500/5',
    accent: 'text-slate-300',
    highlight: true,
    icon: Globe,
    badge: 'Populaire',
    perks: [
      'Logo premium sur tous les visuels',
      'Activation de marque sur place (table/banner)',
      'Story IG dédiée + mention newsletter',
      '8 billets GA + 2 billets VIP',
      'Rapport de visibilité post-événement',
    ],
  },
  {
    tier: 'Gold',
    price: 'Dès 5 000$',
    color: 'border-yellow-500/30 bg-yellow-900/5',
    accent: 'text-yellow-400',
    icon: Crown,
    perks: [
      'Naming rights sur un espace ou une activité',
      'Intégration totale dans la communication (before/during/after)',
      'Table VIP + bouteilles incluses',
      '15 billets GA + 5 billets VIP',
      'Prise de parole exclusive (2 min)',
      'Rapport de reach complet avec statistiques',
      'Option partenariat annuel multi-événements',
    ],
  },
];

const currentPartners = [
  { name: 'Partenaire A', logo: '🏢' },
  { name: 'Partenaire B', logo: '🎵' },
  { name: 'Partenaire C', logo: '🥂' },
  { name: 'Partenaire D', logo: '👔' },
];

export default function PartnersPage() {
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('contact'),
      email: formData.get('email'),
      type: 'partnership',
      message: `Société: ${formData.get('company')} | Package: ${formData.get('package')} | Type: ${formData.get('type')} | Message: ${formData.get('message')}`,
    };
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const inputClass = 'w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors text-white placeholder-white/20 text-sm';
  const selectClass = 'w-full bg-white/10 border border-white/15 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors text-white appearance-none cursor-pointer text-sm';

  return (
    <main className="pt-28 pb-32">
      <section className="px-6 max-w-7xl mx-auto">
        <BackButton to="/" />

        {/* Header */}
        <div className="text-center mb-20 mt-12">
          <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Collaboration</span>
          <h1 className="text-5xl md:text-8xl font-display font-black uppercase leading-none mb-8 tracking-tighter">
            Partenariats<br /><span className="text-gradient">&amp; Sponsors</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            Associez votre image à l'excellence. Ivoire Production offre des opportunités de visibilité premium auprès d'une communauté ciblée, engagée et influente.
          </p>

          {/* Audience Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-12">
            {[
              { n: '2 000+', l: 'Participants cumulés' },
              { n: '18–35', l: 'Tranche d\'âge principale' },
              { n: '90%', l: 'Communauté afro-diasporique' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-display font-black text-primary">{s.n}</p>
                <p className="text-[10px] text-white/40 uppercase tracking-widest font-black">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Package Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-24">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl border p-8 flex flex-col gap-5 ${pkg.color} ${pkg.highlight ? 'shadow-[0_0_50px_-10px_rgba(255,255,255,0.1)]' : ''}`}
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-6 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">{pkg.badge}</span>
              )}
              <pkg.icon className={`w-8 h-8 ${pkg.accent}`} strokeWidth={1.5} />
              <div>
                <p className={`text-xs font-black uppercase tracking-[0.2em] mb-1 ${pkg.accent}`}>{pkg.tier}</p>
                <p className="text-3xl font-display font-black text-white">{pkg.price}</p>
              </div>
              <ul className="space-y-2.5 flex-1">
                {pkg.perks.map((perk, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-white/60">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.accent}`} /> {perk}
                  </li>
                ))}
              </ul>
              <a
                href="#partner-form"
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-tighter text-sm text-center transition-all hover:scale-[1.02] ${
                  pkg.highlight ? 'bg-primary text-white shadow-[0_0_20px_rgba(255,82,27,0.3)]' : 'bg-white/8 border border-white/15 text-white hover:bg-white/15'
                }`}
              >
                Choisir {pkg.tier}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Current Partners (placeholder) */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-3">Ils nous font confiance</span>
            <h2 className="text-3xl font-display font-black uppercase">Nos Partenaires</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {currentPartners.map((p, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-sm font-black uppercase tracking-widest text-white/40">
                <span className="text-2xl">{p.logo}</span> {p.name}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div id="partner-form" className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Rejoignez-nous</span>
            <h2 className="text-3xl md:text-5xl font-display font-black uppercase mb-4">Devenir Partenaire</h2>
            <p className="text-white/50 text-sm">Décrivez votre projet. Notre équipe vous répond sous 48h.</p>
          </div>

          {status === 'success' ? (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass rounded-3xl p-12 text-center space-y-5">
              <span className="text-5xl block">🤝</span>
              <h3 className="text-2xl font-display font-black uppercase">Proposition reçue !</h3>
              <p className="text-white/50">Nous examinerons votre demande et reviendrons vers vous sous 48h.</p>
              <button onClick={() => setStatus('idle')} className="text-primary font-bold text-sm uppercase tracking-widest hover:underline">Envoyer une autre demande</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {status === 'error' && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-5 py-4 text-red-400 text-sm">
                  Erreur. Contactez-nous à info@ivoireproduction.ca
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-5">
                <input name="company" type="text" required placeholder="Nom de l'entreprise *" className={inputClass} />
                <input name="contact" type="text" required placeholder="Votre nom complet *" className={inputClass} />
              </div>
              <input name="email" type="email" required placeholder="Email professionnel *" className={inputClass} />

              <div className="relative">
                <select name="package" required className={selectClass}>
                  <option value="" className="bg-neutral-900">Package d'intérêt *</option>
                  <option className="bg-neutral-900">Bronze — Dès 500$</option>
                  <option className="bg-neutral-900">Silver — Dès 1 500$</option>
                  <option className="bg-neutral-900">Gold — Dès 5 000$</option>
                  <option className="bg-neutral-900">Partenariat personnalisé</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
                  <ChevronDown className="w-5 h-5" />
                </div>
              </div>

              <div className="relative">
                <select name="type" required className={selectClass}>
                  <option value="" className="bg-neutral-900">Type de partenariat *</option>
                  <option className="bg-neutral-900">Sponsoring événement unique</option>
                  <option className="bg-neutral-900">Partenariat annuel multi-événements</option>
                  <option className="bg-neutral-900">Activation de marque sur place</option>
                  <option className="bg-neutral-900">Partenariat médias / couverture</option>
                  <option className="bg-neutral-900">Autre</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-primary">
                  <ChevronDown className="w-5 h-5" />
                </div>
              </div>

              <textarea name="message" rows={5} placeholder="Décrivez votre projet, vos objectifs, votre audience cible..." className={`${inputClass} resize-none`} />

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-tighter text-base hover:scale-[1.02] transition-transform shadow-xl shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <ArrowRight className="w-5 h-5" />
                {status === 'loading' ? 'Envoi en cours...' : 'Envoyer ma proposition'}
              </button>
              <p className="text-center text-white/20 text-xs">Toutes les propositions sérieuses reçoivent une réponse · Réponse sous 48h</p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
