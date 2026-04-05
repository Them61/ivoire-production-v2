import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, Mail, Phone, MessageCircle, Instagram, Facebook, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const form = e.currentTarget;
    const data = {
      email: (form.querySelector('[name="email"]') as HTMLInputElement)?.value,
      name: (form.querySelector('[name="name"]') as HTMLInputElement)?.value,
      type: 'contact',
      message: `Sujet: ${(form.querySelector('[name="subject"]') as HTMLInputElement)?.value} | Message: ${(form.querySelector('[name="message"]') as HTMLTextAreaElement)?.value}`,
    };
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const inputClass = 'w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors text-white placeholder-white/20 text-sm';

  return (
    <main className="min-h-screen pt-28 pb-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-20">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Nous contacter</span>
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase leading-[1] mb-6">Parlons-<br />nous</h1>
          <p className="text-white/50 text-lg max-w-lg">Une question, une demande de partenariat ou un projet événementiel ? Notre équipe est à votre écoute.</p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_440px] gap-16">

          {/* Form */}
          <div>
            {status === 'success' ? (
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass rounded-3xl p-12 text-center space-y-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-black uppercase">Message envoyé !</h3>
                <p className="text-white/50">Nous vous répondrons dans les 24h ouvrables.</p>
                <button onClick={() => setStatus('idle')} className="text-primary font-bold text-sm uppercase tracking-widest hover:underline">
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {status === 'error' && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-5 py-4 text-red-400 text-sm">
                    Une erreur est survenue. Contactez-nous directement à info@ivoireproduction.ca
                  </div>
                )}
                <div className="grid md:grid-cols-2 gap-5">
                  <input name="name" type="text" required placeholder="Nom complet *" className={inputClass} />
                  <input name="email" type="email" required placeholder="Adresse email *" className={inputClass} />
                </div>
                <input name="subject" type="text" required placeholder="Sujet *" className={inputClass} />
                <textarea name="message" rows={6} required placeholder="Votre message *" className={`${inputClass} resize-none`} />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-tighter text-base hover:scale-[1.01] active:scale-[0.99] transition-transform shadow-xl shadow-primary/20 disabled:opacity-50"
                >
                  {status === 'loading' ? 'Envoi en cours...' : 'Envoyer le message'}
                </button>
              </form>
            )}

            {/* Private Event CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 bg-gradient-to-r from-primary/10 to-transparent border border-primary/20 rounded-3xl p-8"
            >
              <p className="text-primary text-xs font-black uppercase tracking-[0.2em] mb-2">Événement Privé</p>
              <h3 className="text-2xl font-display font-black uppercase mb-3">Vous avez un projet ?<br />Parlons-en.</h3>
              <p className="text-white/50 text-sm mb-6">
                Anniversaires, lancements, soirées d'entreprise, célébrations privées. Nous créons des expériences sur-mesure.
              </p>
              <a
                href="mailto:info@ivoireproduction.ca?subject=Événement privé"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-black uppercase tracking-tighter text-sm hover:scale-105 transition-transform"
              >
                <Mail className="w-4 h-4" /> Discutons de votre projet
              </a>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass rounded-3xl p-8 space-y-6">
              <h3 className="text-xl font-display font-black uppercase">Coordonnées directes</h3>

              <a href="mailto:info@ivoireproduction.ca" className="flex items-center gap-4 group hover:text-primary transition-colors">
                <div className="w-12 h-12 bg-white/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-white/30 font-black uppercase tracking-widest mb-0.5">Email</p>
                  <p className="text-sm font-medium">info@ivoireproduction.ca</p>
                </div>
              </a>

              <a href="https://wa.me/15141234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group hover:text-primary transition-colors">
                <div className="w-12 h-12 bg-white/5 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center transition-colors">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-white/30 font-black uppercase tracking-widest mb-0.5">WhatsApp</p>
                  <p className="text-sm font-medium">+1 (514) 123-4567</p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="glass rounded-3xl p-8 space-y-5">
              <h3 className="text-xl font-display font-black uppercase">Réseaux sociaux</h3>
              {[
                { Icon: Instagram, label: 'Instagram', handle: '@ivoireproduction', url: 'https://instagram.com/ivoireproduction', color: 'from-purple-500/20 to-pink-500/20 border-purple-500/20 hover:border-purple-500/40' },
                { Icon: Facebook, label: 'Facebook', handle: 'Ivoire Production', url: 'https://facebook.com/ivoireproduction', color: 'from-blue-600/20 to-blue-500/10 border-blue-600/20 hover:border-blue-500/40' },
              ].map(({ Icon, label, handle, url, color }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 bg-gradient-to-r ${color} border rounded-2xl px-5 py-4 transition-all group`}
                >
                  <Icon className="w-6 h-6 text-white/70 group-hover:text-white transition-colors" />
                  <div className="flex-1">
                    <p className="text-xs text-white/40 font-black uppercase tracking-widest">{label}</p>
                    <p className="text-sm font-bold text-white">{handle}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors" />
                </a>
              ))}
            </div>

            {/* Hours */}
            <div className="glass rounded-3xl p-8">
              <h3 className="text-xl font-display font-black uppercase mb-5">Disponibilité</h3>
              <div className="space-y-3 text-sm">
                {[
                  { day: 'Lundi – Vendredi', hours: '9h00 – 18h00' },
                  { day: 'Samedi', hours: '10h00 – 15h00' },
                  { day: 'Dimanche', hours: 'Fermé' },
                ].map(({ day, hours }) => (
                  <div key={day} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <span className="text-white/50">{day}</span>
                    <span className={`font-bold ${hours === 'Fermé' ? 'text-white/20' : 'text-white'}`}>{hours}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs mt-4">* Réponse garantie dans les 24h ouvrables</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
