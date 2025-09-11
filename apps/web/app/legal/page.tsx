import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mentions légales - Mandarin Trainer',
  description: 'Mentions légales, politique de confidentialité et conditions d\'utilisation',
};

export default function LegalPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">⚖️ Mentions légales</h1>
      
      <div className="space-y-8">
        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Informations légales</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">Éditeur</h3>
              <p>Mandarin Trainer<br />
              Application web éducative<br />
              Contact: contact@mandarin-trainer.fr</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Hébergement</h3>
              <p>GitHub Pages<br />
              GitHub, Inc.<br />
              88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis</p>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Politique de confidentialité</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">Données collectées</h3>
              <p>Mandarin Trainer fonctionne entièrement côté client. Vos données de progression sont stockées localement dans votre navigateur et ne sont jamais transmises à nos serveurs.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Cookies</h3>
              <p>L'application utilise uniquement des cookies techniques nécessaires au fonctionnement (stockage local, préférences utilisateur). Aucun cookie de suivi ou publicitaire n'est utilisé.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Analytics</h3>
              <p>Aucun service d'analyse tiers n'est utilisé. Votre utilisation de l'application reste privée.</p>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Conditions d'utilisation</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">Utilisation autorisée</h3>
              <p>Mandarin Trainer est mis à disposition gratuitement pour un usage éducatif personnel. Toute utilisation commerciale est interdite sans autorisation préalable.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Propriété intellectuelle</h3>
              <p>Le code source est disponible sous licence MIT. Le contenu pédagogique et les données linguistiques restent la propriété de leurs auteurs respectifs.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Limitation de responsabilité</h3>
              <p>L'application est fournie "en l'état" sans garantie. Les auteurs ne peuvent être tenus responsables des erreurs ou omissions dans le contenu pédagogique.</p>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Licences open source</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">Code source</h3>
              <p>Le code source de Mandarin Trainer est disponible sous licence MIT sur GitHub. Vous êtes libre de le consulter, l'utiliser et le modifier selon les termes de cette licence.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Dépendances</h3>
              <p>L'application utilise diverses bibliothèques open source sous leurs licences respectives (MIT, Apache 2.0, BSD). La liste complète est disponible dans le fichier package.json du projet.</p>
            </div>
          </div>
        </section>

        <section className="bg-blue-50 p-6 rounded-xl border border-blue-200">
          <h3 className="font-semibold mb-2 text-blue-900">Contact</h3>
          <p className="text-blue-800">
            Pour toute question concernant ces mentions légales ou la protection de vos données, 
            contactez-nous à l'adresse : <span className="font-medium">legal@mandarin-trainer.fr</span>
          </p>
        </section>
      </div>
    </div>
  );
}