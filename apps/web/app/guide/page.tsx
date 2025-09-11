import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Guide d\'apprentissage - Mandarin Trainer',
  description: 'Ressources et méthodes pour bien commencer l\'apprentissage du chinois',
};

export default function GuidePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">🗺️ Guide</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <section className="bg-white p-8 rounded-xl shadow-sm border mb-8">
            <h2 className="text-2xl font-bold mb-6">Comment bien commencer ?</h2>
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

          <section className="bg-white p-8 rounded-xl shadow-sm border">
            <h2 className="text-2xl font-bold mb-6">Méthode phonétique française</h2>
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
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-4">📊 Niveaux HSK</h3>
            <div className="space-y-3">
              {hskLevels.map((level) => (
                <div key={level.level} className="flex justify-between items-center p-2 border rounded">
                  <span className="font-medium">HSK {level.level}</span>
                  <span className="text-sm text-gray-600">{level.words} mots</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="font-semibold mb-4">🔗 Ressources utiles</h3>
            <div className="space-y-2">
              {resources.map((resource, index) => (
                <div key={index} className="text-sm">
                  <div className="font-medium">{resource.name}</div>
                  <div className="text-gray-600">{resource.description}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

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