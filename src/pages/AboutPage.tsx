import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Users, Music, ArrowRight, Check, Crown } from 'lucide-react';
import BackButton from '../components/BackButton';
import { MagicCard } from '../components/ui/magic-card';

const stats = [
  { num: '7+', label: 'Éditions organisées', icon: Star },
  { num: '2 000+', label: 'Participants cumulés', icon: Users },
  { num: '500', label: 'Participants, Indépendance 2025', icon: Crown },
  { num: '300', label: 'Moyenne par événement', icon: Music },
];

const teamMembers = [
  { name: 'Fondateur', role: 'Direction artistique & Vision', img: '/assets/images/gal1.jpg' },
  { name: 'Production', role: 'Logistique & Opérations', img: '/assets/images/gal2.jpg' },
  { name: 'Marketing', role: 'Stratégie & Communication', img: '/assets/images/gal3.jpg' },
];

const values = [
  {
    icon: '🏆',
    title: 'Excellence',
    desc: "Chaque détail compte. De la scénographie à la sécurité, nous ciblons l'impeccable à chaque édition.",
  },
  {
    icon: '🤝',
    title: 'Hospitalité',
    desc: 'Chaque participant est un invité. Nous créeons des espaces où chacun se sent bienvenu et célébré.',
  },
  {
    icon: '🌍',
    title: 'Fierté Culturelle',
    desc: "Nous célébrons l'identité ivoirienne et afro-urbaine au cœur de Montréal avec une profonde fierté.",
  },
  {
    icon: '✨',
    title: 'Immersion',
    desc: 'Nos événements ne sont pas juste des soirées — ce sont des expériences qui marquent les esprits.',
  },
];

export default function AboutPage() {
  return (
    <main className="pt-28 pb-32">

      {/* ── Hero ─────────────────────────────────── */}
      <section className="relative px-6 max-w-7xl mx-auto mb-32">
        <BackButton to="/" />
        <div className="grid lg:grid-cols-2 gap-16 items-center mt-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Notre Histoire</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase leading-none mb-8 tracking-tighter">
              L'Art de <br /><span className="text-gradient">L'Exception</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              Fondée en décembre 2024 à Montréal, Ivoire Production est née d'une vision simple : faire rayonner la culture ivoirienne et afro-descendante au Canada.
            </p>
            <p className="text-white/40 leading-relaxed mb-10">
              Depuis notre premier événement, nous avons rassemblé des milliers de participants autour d'expériences festives, inclusives et premium qui célèbrent notre identité avec fierté.
            </p>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,82,27,0.3)]"
            >
              Rejoignez la prochaine expérience <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
              <img src="/assets/images/gal1.jpg" alt="Ivoire Production" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-white px-8 py-5 rounded-3xl font-display font-black">
              <p className="text-4xl">2024</p>
              <p className="text-xs font-black uppercase tracking-widest opacity-70">Fondée à Montréal</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Key Stats ────────────────────────────── */}
      <section className="py-20 px-6 border-y border-white/5 bg-white/[0.01] mb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-primary/60 mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-4xl md:text-5xl font-display font-black text-white mb-1">{stat.num}</p>
                <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-black">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission / Vision / Values ─────────────── */}
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="text-center mb-16">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Ce qui nous anime</span>
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase">Mission &amp; Valeurs</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <MagicCard className="p-8 text-center group h-full">
                <span className="text-4xl mb-5 block">{v.icon}</span>
                <h3 className="text-lg font-display font-black uppercase mb-3 group-hover:text-primary transition-colors">{v.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
              </MagicCard>
            </motion.div>
          ))}
        </div>

        {/* Mission / Vision text */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <MagicCard className="p-10">
            <h3 className="text-2xl font-display font-black uppercase mb-4 group-hover:text-primary transition-colors">Mission</h3>
            <p className="text-white/50 leading-relaxed">
              Créer des événements festifs, inclusifs et sécuritaires qui rassemblent la diaspora, tout en offrant chaque année un rendez-vous signature : <em className="text-primary not-italic font-bold">The Official Ivory Coast Independence Day</em>.
            </p>
          </MagicCard>
          <MagicCard className="p-10">
            <h3 className="text-2xl font-display font-black uppercase mb-4 group-hover:text-primary transition-colors">Vision</h3>
            <p className="text-white/50 leading-relaxed">
              Transformer The Official Ivory Coast Independence Day en un événement prestigieux exporté à travers le monde, et faire d'Ivoire Production une <em className="text-white not-italic font-bold">marque de référence</em> de l'événementiel afro-diasporique.
            </p>
          </MagicCard>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────── */}
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="text-center mb-16">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Qui sommes-nous</span>
          <h2 className="text-4xl md:text-6xl font-display font-black uppercase">L'Équipe</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden aspect-[3/4]"
            >
              <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-white font-display font-black text-xl uppercase">{member.name}</p>
                <p className="text-primary text-xs font-black uppercase tracking-[0.2em]">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────── */}
      <section className="px-6 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-[2.5rem] p-12"
        >
          <span className="text-primary text-4xl block mb-4">🎉</span>
          <h2 className="text-3xl md:text-5xl font-display font-black uppercase mb-6">
            Rejoignez la<br />prochaine expérience
          </h2>
          <p className="text-white/50 mb-10 max-w-lg mx-auto">
            Chaque édition est meilleure que la précédente. Ne manquez pas la vôtre.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/events" className="bg-primary text-white px-10 py-5 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,82,27,0.3)] flex items-center justify-center gap-2">
              Voir les événements <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/vip" className="border border-white/15 text-white px-10 py-5 rounded-full font-black uppercase tracking-tighter hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
              Accès VIP <Crown className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
