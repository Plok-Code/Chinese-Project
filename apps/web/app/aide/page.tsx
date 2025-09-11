import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aide et FAQ - Mandarin Trainer',
  description: 'Réponses aux questions fréquentes et guide d\'utilisation de Mandarin Trainer',
};

export default function AidePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          ❓ Aide & Guide d'apprentissage
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Trouvez des réponses à vos questions et découvrez comment bien commencer l'apprentissage du mandarin
        </p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Guide d'apprentissage */}
          <section className="bg-white p-8 rounded-xl shadow-sm border">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              🗺️ Comment bien commencer ?
            </h2>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-600 mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.tips.map((tip, tipIndex) => (
                        <span key={tipIndex} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                          {tip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Méthode phonétique française */}
          <section className="bg-white p-8 rounded-xl shadow-sm border">
            <h2 className="text-2xl font-bold mb-6">🎵 Méthode phonétique française</h2>
            <p className="text-gray-600 mb-6">
              Notre système unique permet aux francophones de prononcer correctement le chinois 
              en utilisant des sons familiers de la langue française.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {phoneticExamples.map((example, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="font-hanzi text-2xl mb-2">{example.hanzi}</div>
                  <div className="text-sm text-gray-600 mb-1">Pinyin: {example.pinyin}</div>
                  <div className="text-blue-600 font-medium">Français: {example.french}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Questions fréquentes */}
          <section className="bg-white p-8 rounded-xl shadow-sm border">
            <h2 className="text-2xl font-bold mb-6">❓ Questions fréquentes</h2>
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

const steps = [
  {
    title: 'Maîtriser la prononciation',
    description: 'Commencez par apprendre les 4 tons et la phonétique de base. C\'est le fondement de tout apprentissage du chinois.',
    tips: ['Écoutez attentivement', 'Répétez à voix haute', 'Utilisez notre système phonétique']
  },
  {
    title: 'Apprendre le pinyin',
    description: 'Le pinyin vous permet de lire et écrire les sons chinois avec l\'alphabet latin.',
    tips: ['Pratiquez quotidiennement', 'Mémorisez les combinaisons', 'Associez aux tons']
  },
  {
    title: 'Découvrir les caractères',
    description: 'Commencez par les caractères les plus fréquents et apprenez leur structure logique.',
    tips: ['Ordre des traits', 'Radicaux', 'Répétition espacée']
  },
  {
    title: 'Pratiquer régulièrement',
    description: 'La constance est clé. 15-30 minutes par jour sont plus efficaces que 3h une fois par semaine.',
    tips: ['Planning régulier', 'Objectifs réalisables', 'Variez les exercices']
  }
];

const phoneticExamples = [
  { hanzi: '你好', pinyin: 'nǐ hǎo', french: 'ni rrao' },
  { hanzi: '谢谢', pinyin: 'xiè xie', french: 'ché-ché' },
  { hanzi: '中国', pinyin: 'zhōng guó', french: 'djong gouo' },
  { hanzi: '学习', pinyin: 'xué xí', french: 'chué chi' }
];

const hskLevels = [
  { level: 1, words: 150 },
  { level: 2, words: 300 },
  { level: 3, words: 600 },
  { level: 4, words: 1200 },
  { level: 5, words: 2500 },
  { level: 6, words: 5000 }
];

const resources = [
  { name: 'Pleco', description: 'Dictionnaire incontournable' },
  { name: 'Anki', description: 'Cartes mémoire espacées' },
  { name: 'HelloChinese', description: 'App mobile complète' },
  { name: 'ChinesePod', description: 'Podcasts par niveau' }
];