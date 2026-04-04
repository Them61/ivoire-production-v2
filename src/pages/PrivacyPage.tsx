import { motion } from 'motion/react';
import BackButton from '../components/BackButton';

export default function PrivacyPage() {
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
          <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs mb-6 block">Engagement & Transparence</span>
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase leading-none mb-12">Politique de <br /> <span className="text-gradient">Confidentialité</span></h1>
          
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 space-y-12 text-white/70 leading-relaxed overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -z-10" />
            
            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">1. Collecte des données</h2>
              <p>
                Ivoire Production s'engage à protéger la vie privée de ses utilisateurs. Nous collectons uniquement les informations nécessaires au bon fonctionnement de nos services (nom, prénom, email, téléphone) lors de votre inscription à notre Waitlist ou à notre newsletter.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">2. Utilisation des informations</h2>
              <p>
                Vos données sont utilisées exclusivement pour :
              </p>
              <ul className="list-disc list-inside mt-4 space-y-2 ml-4">
                <li>Vous informer des événements à venir</li>
                <li>Fournir un accès prioritaire à la billetterie</li>
                <li>Améliorer votre expérience sur notre plateforme</li>
                <li>Répondre à vos demandes de support</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">3. Protection et Sécurité</h2>
              <p>
                Nous mettons en œuvre des mesures de sécurité rigoureuses pour protéger vos données contre tout accès non autorisé. Nous ne vendons, n'échangeons, ni ne transférons vos informations personnelles identifiables à des tiers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">4. Vos Droits</h2>
              <p>
                Conformément aux lois en vigueur, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles. Pour exercer ces droits, contactez-nous à l'adresse : <span className="text-primary font-bold">info@ivoireproduction.ca</span>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display font-black uppercase text-white mb-6">5. Cookies</h2>
              <p>
                Notre site utilise des cookies pour améliorer la navigation et analyser le trafic de manière anonyme. Vous pouvez désactiver les cookies dans les réglages de votre navigateur.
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
