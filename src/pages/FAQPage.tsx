import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import BackButton from '../components/BackButton';
import { MagicCard } from '../components/ui/magic-card';

const faqs = [
  {
    q: "Comment réserver mon billet ?",
    a: "Vous pouvez réserver directement sur la page de l'événement souhaité. Sélectionnez votre type de billet (Admission Générale ou VIP) et suivez les étapes de paiement sécurisé."
  },
  {
    q: "Quels sont les avantages du VIP ?",
    a: "Les membres d’une table VIP n’ont pas besoin d’acheter de billet d’entrée. Ils bénéficient d’un accès prioritaire à l’événement, ce qui signifie qu’ils n’attendent pas dans la file. Chaque table VIP dispose également : d’une hôtesse attitrée, d’un service de bouteilles directement à la table pour offrir une expérience premium tout au long de la soirée."
  },
  {
    q: "Y a-t-il un dress code spécifique ?",
    a: "Il n’y a pas de dress code strict pour nos événements. Cependant, nous encourageons fortement nos invités à faire un effort sur leur tenue afin de contribuer à l’ambiance élégante et festive de nos soirées. Lorsqu’un événement possède un thème spécifique (par exemple All White, Jersey Party, etc.), il est impératif de respecter le thème afin de préserver l’expérience et l’identité visuelle de l’événement."
  },
  {
    q: "Puis-je me faire rembourser mon billet ?",
    a: "Tous les billets sont vente finale et non remboursables. Un remboursement peut uniquement être envisagé dans les cas suivants : force majeure, annulation de l’événement par Ivoire Production"
  },
  {
    q: "Comment recevoir mon billet ?",
    a: "Une fois le paiement validé, vous recevrez instantanément votre billet avec un QR code unique par email. Ce code sera scanné à l'entrée de l'événement."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="pt-32 pb-24">
      <section className="px-6 max-w-3xl mx-auto">
        <BackButton to="/" />
        <div className="text-center mb-20">
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Aide</span>
          <h1 className="text-5xl md:text-8xl font-display font-black uppercase leading-none mb-8">Questions <br /> <span className="text-gradient">Fréquentes</span></h1>
          <p className="text-ink/60 text-lg">
            Tout ce que vous devez savoir pour préparer votre expérience Ivoire Production.
          </p>
        </div>

        <div className="space-y-4 max-w-2xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-3xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-display font-black uppercase tracking-tight text-lg">{faq.q}</span>
                {openIndex === i ? <Minus className="text-primary" /> : <Plus className="text-primary" />}
              </button>
              <motion.div
                initial={false}
                animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="p-8 pt-0 text-ink/60 leading-relaxed border-t border-white/5 mt-4">
                  {faq.a}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <MagicCard className="mt-20 p-12 text-center">
          <h3 className="text-2xl font-display font-black uppercase mb-4 group-hover:text-primary transition-colors">Encore des questions ?</h3>
          <p className="text-ink/60 mb-8 group-hover:text-ink/80 transition-colors">Notre équipe est là pour vous aider.</p>
          <a href="/contact" className="inline-block bg-primary text-white px-10 py-4 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,82,27,0.2)]">
            Nous contacter
          </a>
        </MagicCard>
      </section>
    </main>
  );
}
