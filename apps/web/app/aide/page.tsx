import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aide et FAQ - Mandarin Trainer',
  description: 'Réponses aux questions fréquentes et guide d\'utilisation de Mandarin Trainer',
};

export default function AidePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">❓ Aide</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <section className="bg-white p-8 rounded-xl shadow-sm border mb-8">
            <h2 className="text-2xl font-bold mb-6">Questions fréquentes</h2>
            <div className="space-y-6">
              {faq.map((item, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0 pb-6 last:pb-0">
                  <h3 className="font-semibold text-lg mb-3">{item.question}</h3>
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-4">🚀 Raccourcis clavier</h3>
            <div className="space-y-2 text-sm">
              {shortcuts.map((shortcut, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-600">{shortcut.action}</span>
                  <code className="bg-gray-100 px-2 py-1 rounded text-xs">{shortcut.key}</code>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-4">📧 Contact</h3>
            <div className="space-y-3 text-sm">
              <div>
                <div className="font-medium">Support technique</div>
                <div className="text-gray-600">support@mandarin-trainer.fr</div>
              </div>
              <div>
                <div className="font-medium">Suggestions</div>
                <div className="text-gray-600">feedback@mandarin-trainer.fr</div>
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-4">🔧 Problèmes techniques</h3>
            <div className="space-y-2 text-sm">
              {troubleshooting.map((item, index) => (
                <div key={index}>
                  <div className="font-medium">{item.problem}</div>
                  <div className="text-gray-600">{item.solution}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const faq = [
  {
    question: 'Comment fonctionne le système de tons ?',
    answer: 'Le chinois mandarin utilise 4 tons principaux plus un ton neutre. Chaque ton change complètement le sens du mot. Notre système utilise des couleurs et des symboles pour vous aider à les mémoriser.'
  },
  {
    question: 'Qu\'est-ce que la phonétique française ?',
    answer: 'C\'est notre système unique qui transcrit les sons chinois en utilisant la phonétique française familière. Par exemple, "你好" (nǐ hǎo) devient "ni rrao" pour vous aider à prononcer correctement.'
  },
  {
    question: 'Combien de temps pour apprendre le chinois ?',
    answer: 'Cela dépend de vos objectifs. Pour les bases (HSK 1-2), comptez 6 mois à 1 an avec une pratique régulière. Pour un niveau conversationnel (HSK 4), environ 2-3 ans.'
  },
  {
    question: 'L\'application fonctionne-t-elle hors ligne ?',
    answer: 'Oui, Mandarin Trainer est une Progressive Web App qui fonctionne hors ligne une fois téléchargée. Vous pouvez continuer vos exercices même sans connexion internet.'
  },
  {
    question: 'Comment réinitialiser ma progression ?',
    answer: 'Rendez-vous dans les paramètres de votre profil et cliquez sur "Réinitialiser la progression". Attention, cette action est irréversible.'
  }
];

const shortcuts = [
  { action: 'Répéter audio', key: 'R' },
  { action: 'Valider réponse', key: 'Entrée' },
  { action: 'Passer exercice', key: 'Espace' },
  { action: 'Afficher aide', key: '?' },
  { action: 'Mode plein écran', key: 'F11' }
];

const troubleshooting = [
  {
    problem: 'Pas de son',
    solution: 'Vérifiez les permissions audio du navigateur'
  },
  {
    problem: 'Caractères non affichés',
    solution: 'Installez une police chinoise sur votre système'
  },
  {
    problem: 'Application lente',
    solution: 'Videz le cache du navigateur'
  }
];