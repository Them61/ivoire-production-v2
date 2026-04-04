import { motion } from 'motion/react';
import BackButton from '../components/BackButton';
import { MagicCard } from '../components/ui/magic-card';

export default function AboutPage() {
  return (
    <main className="pt-32 pb-24">
      <section className="px-6 max-w-7xl mx-auto">
        <BackButton to="/" />
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <div>
            <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Notre Histoire</span>
            <h1 className="text-5xl md:text-8xl font-display font-black uppercase leading-none mb-8">L'Art de <br /> <span className="text-gradient">L'Exception</span></h1>
            <p className="text-ink/60 text-lg leading-relaxed mb-8">
              Ivoire Production a été fondée en décembre 2024 à partir d’une vision simple : faire rayonner la culture ivoirienne et afro-descendante à Montréal et au Canada.
            </p>
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div className="flex flex-col">
                <span className="text-3xl font-display font-black text-primary">7</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Événements organisés</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-black text-primary">2000+</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Participants au total</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-black text-primary">500</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-ink/40">participants — Indépendance 2025</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-black text-primary">300</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Moyenne par événement</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
              <img
                src="/assets/images/gal1.jpg"
                alt="About Ivoire"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-32">
          {[
            { 
              title: "Mission", 
              desc: "Créer des événements festifs, inclusifs et sécuritaires qui rassemblent la diaspora, tout en offrant chaque année un rendez-vous signature : The Official Ivory Coast Independence Day." 
            },
            { 
              title: "Valeurs", 
              desc: "Excellence, Hospitalité et Fierté Culturelle. Nous créons des expériences marquantes, accueillons chacun avec respect et célébrons l'identité ivoirienne avec une profonde fierté." 
            },
            { 
              title: "Vision", 
              desc: "Transformer The Official Ivory Coast Independence Day en un événement prestigieux exporté à travers le monde, et faire d’Ivoire Production une marque de référence." 
            },
          ].map((item, i) => (
            <MagicCard key={i} className="p-12 text-center h-full">
              <h3 className="text-2xl font-display font-black uppercase mb-6 group-hover:text-primary transition-colors duration-300 transform group-hover:scale-105">{item.title}</h3>
              <p className="text-ink/50 leading-relaxed group-hover:text-ink/70 transition-colors">{item.desc}</p>
            </MagicCard>
          ))}
        </div>
      </section>
    </main>
  );
}
