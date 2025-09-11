import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lecture chinoise - Mandarin Trainer',
  description: 'Apprenez à lire le chinois : du pinyin aux caractères, progression naturelle',
};

export default function LecturePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">📖 Lecture</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => (
          <div key={module.id} className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-3xl mb-4">{module.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{module.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{module.description}</p>
            <div className="text-blue-600 text-sm font-medium">
              {module.lessonCount} leçons
            </div>
          </div>
        ))}
      </div>

      <section className="mt-12 bg-white p-8 rounded-xl shadow-sm border">
        <h2 className="text-2xl font-bold mb-6">Progression recommandée</h2>
        <div className="space-y-4">
          {progression.map((step, index) => (
            <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-sm">{index + 1}</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const modules = [
  {
    id: 'pinyin',
    icon: '🔤',
    title: 'Pinyin',
    description: 'Système de romanisation du chinois',
    lessonCount: 15
  },
  {
    id: 'radicaux',
    icon: '⚡',
    title: 'Radicaux',
    description: 'Éléments de base des caractères chinois',
    lessonCount: 214
  },
  {
    id: 'hanzi',
    icon: '漢',
    title: 'Hanzi',
    description: 'Caractères chinois par niveau de difficulté',
    lessonCount: 3000
  }
];

const progression = [
  {
    title: 'Maîtriser le pinyin',
    description: 'Commencez par apprendre à lire et prononcer le pinyin avec les tons'
  },
  {
    title: 'Découvrir les radicaux',
    description: 'Apprenez les 214 radicaux pour comprendre la structure des caractères'
  },
  {
    title: 'Premiers caractères',
    description: 'Commencez par les caractères les plus simples et fréquents'
  },
  {
    title: 'Lecture guidée',
    description: 'Pratiquez la lecture avec aide pinyin puis sans aide'
  },
  {
    title: 'Textes complets',
    description: 'Lisez des textes adaptés à votre niveau'
  }
];