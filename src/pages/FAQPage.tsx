import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Ticket, ArrowRight, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqCategories = [
  {
    id: 'achat',
    label: 'Achat & Remboursement',
    icon: '🎫',
    items: [
      {
        q: 'Comment acheter un billet ?',
        a: 'Rendez-vous sur la page de l\'événement et cliquez sur le bouton "Acheter mon billet". Vous serez redirigé vers notre plateforme de billetterie partenaire (Tixtree) pour finaliser votre achat de manière sécurisée.',
      },
      {
        q: 'Les billets sont-ils remboursables ?',
        a: 'Les billets sont non-remboursables. En cas d\'impossibilité de participer, vous pouvez transférer votre billet à une autre personne jusqu\'à 48h avant l\'événement en nous contactant à info@ivoireproduction.ca. En cas d\'annulation de l\'événement par l\'organisateur, un remboursement complet est émis.',
      },
      {
        q: 'Puis-je acheter plusieurs billets en même temps ?',
        a: 'Oui, vous pouvez acheter jusqu\'à 10 billets par transaction. Pour des groupes plus importants, contactez-nous pour un tarif de groupe via notre page VIP & Tables.',
      },
      {
        q: 'Quels modes de paiement sont acceptés ?',
        a: 'Nous acceptons toutes les cartes de crédit et de débit (Visa, Mastercard, Amex), ainsi que les paiements par Apple Pay et Google Pay via notre plateforme Tixtree.',
      },
    ],
  },
  {
    id: 'entree',
    label: 'QR Code & Entrée',
    icon: '📱',
    items: [
      {
        q: 'Comment fonctionne mon billet numérique ?',
        a: 'Après l\'achat, vous recevrez un email de confirmation contenant un QR code unique. Présentez ce code à l\'entrée de l\'événement sur votre téléphone ou imprimé. Assurez-vous que votre écran est suffisamment lumineux pour que celui-ci soit scannable.',
      },
      {
        q: 'Dois-je apporter une pièce d\'identité ?',
        a: 'Oui, obligatoirement. Une pièce d\'identité avec photo valide est requise pour tous les participants (18+). Le nom sur votre billet doit correspondre au nom sur votre pièce d\'identité.',
      },
      {
        q: 'Je n\'ai pas reçu mon email de confirmation. Que faire ?',
        a: 'Vérifiez d\'abord vos dossiers spam et courriers indésirables. Si vous ne trouvez toujours pas l\'email, contactez-nous à info@ivoireproduction.ca en indiquant votre nom et l\'adresse email utilisée lors de l\'achat.',
      },
      {
        q: 'Puis-je entrer et sortir de l\'événement ?',
        a: 'La politique de réentrée dépend de chaque lieu. Elle sera précisée sur votre billet et communiquée à l\'entrée le soir de l\'événement.',
      },
    ],
  },
  {
    id: 'vip',
    label: 'Politique VIP',
    icon: '💎',
    items: [
      {
        q: 'Comment réserver une table VIP ?',
        a: 'Rendez-vous sur notre page "VIP & Tables" et remplissez le formulaire de demande. Notre équipe vous contactera dans les 24h pour confirmer votre réservation et discuter des détails.',
      },
      {
        q: 'Quelle est la différence entre un billet VIP et une table VIP ?',
        a: 'Un billet VIP vous donne accès à la zone VIP avec service aux tables, mais sans place garantie. Une table VIP garantit un espace privatisé pour votre groupe avec un hôte personnel et un service bouteille inclus.',
      },
      {
        q: 'Y a-t-il un minimum de consommation pour les tables ?',
        a: 'Oui, un minimum de consommation est requis, qui varie selon la table et l\'événement. Ce montant est communiqué lors de la confirmation de votre réservation.',
      },
    ],
  },
  {
    id: 'dresscode',
    label: 'Dress Code',
    icon: '👗',
    items: [
      {
        q: 'Quel est le dress code général ?',
        a: 'Tenue soignée et festive requise. Les survêtements, vêtements de sport (sauf événements thématiques), t-shirts avec logos offensants et chaussures décontractées sont déconseillés. La direction se réserve le droit de refuser l\'entrée.',
      },
      {
        q: 'Est-ce que le dress code est strictement appliqué ?',
        a: 'Oui. Nous tenons à maintenir une ambiance et un standing premium pour tous nos participants. Le non-respect du dress code peut entraîner le refus d\'entrée sans remboursement.',
      },
      {
        q: 'Comment connaître le dress code spécifique à un événement ?',
        a: 'Chaque événement a son dress code indiqué sur sa page dédiée et dans l\'email de confirmation. Certains événements (All White, Jersey Day, etc.) ont un dress code thématique strict.',
      },
    ],
  },
  {
    id: 'mobilite',
    label: 'Accessibilité',
    icon: '♿',
    items: [
      {
        q: 'L\'événement est-il accessible aux personnes à mobilité réduite ?',
        a: 'Nous faisons notre possible pour que chaque événement soit accessible à tous. Contactez-nous avant l\'événement à info@ivoireproduction.ca afin que nous puissions vous préparer un accueil adapté et vous informer des aménagements disponibles au lieu.',
      },
      {
        q: 'Puis-je bénéficier d\'une assistance à l\'entrée ?',
        a: 'Absolument. En nous informant à l\'avance, notre équipe de sécurité pourra vous accueillir en priorité et s\'assurer que votre expérience soit aussi confortable que possible.',
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact & Autre',
    icon: '💬',
    items: [
      {
        q: 'Comment contacter l\'équipe d\'Ivoire Production ?',
        a: 'Par email à info@ivoireproduction.ca (réponse sous 24h), ou via nos réseaux sociaux Instagram et Facebook @ivoireproduction. Pour les urgences le jour de l\'événement, un numéro de contact est fourni dans votre email de confirmation.',
      },
      {
        q: 'Puis-je proposer un partenariat ou une collaboration ?',
        a: 'Nous sommes toujours ouverts aux collaborations. Rendez-vous sur notre page "Partenariats" pour découvrir nos offres et soumettre une demande. Nous répondons à toutes les propositions sérieuses.',
      },
      {
        q: 'Puis-je organiser un événement privé avec Ivoire Production ?',
        a: 'Oui ! Nous organisons également des événements privés (anniversaires, lancements de produits, célébrations d\'entreprise). Contactez-nous à info@ivoireproduction.ca pour discuter de votre projet.',
      },
    ],
  },
];

function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${open === i ? 'border-primary/30 bg-primary/3' : 'border-white/8 bg-white/[0.02]'}`}>
          <button className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" onClick={() => setOpen(open === i ? null : i)}>
            <span className="font-bold text-white text-sm md:text-base">{item.q}</span>
            <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                <p className="px-6 pb-6 text-white/50 text-sm leading-relaxed">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('achat');
  const active = faqCategories.find(c => c.id === activeCategory)!;

  return (
    <main className="min-h-screen pt-28 pb-32 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <span className="text-primary text-xs font-black uppercase tracking-[0.3em] block mb-4">Aide</span>
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase leading-[1] mb-6">
            Questions<br />Fréquentes
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Trouvez rapidement les réponses à vos questions sur nos événements, billets et services.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {faqCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-black uppercase tracking-[0.15em] transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-primary text-white shadow-[0_0_20px_rgba(255,82,27,0.3)]'
                  : 'bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-white/20'
              }`}
            >
              <span>{cat.icon}</span> {cat.label}
            </button>
          ))}
        </div>

        {/* Active Category */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-display font-black uppercase flex items-center gap-3">
                <span className="text-2xl">{active.icon}</span> {active.label}
              </h2>
            </div>
            <FAQAccordion items={active.items} />
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 border border-white/10 rounded-3xl p-8 md:p-12 text-center"
        >
          <p className="text-white/50 text-lg mb-6">Vous n'avez pas trouvé votre réponse ?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@ivoireproduction.ca"
              className="flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform"
            >
              <Mail className="w-4 h-4" /> Contactez-nous
            </a>
            <Link
              to="/events"
              className="flex items-center justify-center gap-2 border border-white/15 text-white px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:bg-white/5 transition-colors"
            >
              <Ticket className="w-4 h-4" /> Voir les événements <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
