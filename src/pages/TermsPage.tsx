import { motion } from 'motion/react';
import BackButton from '../components/BackButton';

export default function TermsPage() {
  return (
    <main className="pt-32 pb-24 min-h-screen bg-black text-white selection:bg-primary">
      <section className="px-6 max-w-4xl mx-auto">
        <BackButton to="/" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Cadre Légal</span>
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase leading-none mb-12">Conditions <br /> <span className="text-gradient">Générales</span></h1>
          
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 space-y-12 text-white/70 leading-relaxed overflow-hidden relative">
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[100px] -z-10" />
            
            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">1. Acceptation des conditions</h2>
              <p>
                En accédant au site d'Ivoire Production, vous acceptez de vous conformer aux présentes conditions générales d'utilisation. Si vous ne les acceptez pas, merci de ne pas utiliser nos services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">2. Services proposés</h2>
              <p>
                Ivoire Production est une société événementielle proposant des expériences haut de gamme. Le site permet de consulter les événements, de rejoindre une liste d'attente et d'accéder à des billetteries tierces.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">3. Billetterie et Réservations</h2>
              <p>
                Les achats de billets sont soumis aux conditions générales de vente de nos partenaires de billetterie (ex: Tixtree). Ivoire Production n'est pas responsable des litiges liés aux transactions de paiement effectuées sur des plateformes externes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">4. Responsabilité</h2>
              <p>
                Ivoire Production s'efforce de fournir des informations exactes. Toutefois, nous ne saurions être tenus responsables d'éventuelles erreurs ou omissions. Votre présence à nos événements se fait sous votre propre responsabilité.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">5. Propriété Intellectuelle</h2>
              <p>
                L'ensemble du contenu (textes, logos, images, vidéos) présent sur ce site est la propriété exclusive d'Ivoire Production. Toute reproduction sans autorisation est strictement interdite.
              </p>
            </section>
          </div>
          
          <p className="mt-12 text-center text-white/30 text-xs uppercase tracking-widest">
            Dernière mise à jour : 2 Avril 2026
          </p>
        </motion.div>
      </section>
    </main>
  );
}
