import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          🇨🇳 Mandarin Trainer
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Apprenez le mandarin de manière interactive avec notre méthode adaptée aux francophones. 
          Maîtrisez la prononciation, l'écoute, l'écriture et la lecture étape par étape.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/aide" 
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            🚀 Commencer l'apprentissage
          </Link>
          <Link 
            href="/culture" 
            className="px-8 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
          >
            🏮 Découvrir la culture
          </Link>
        </div>
      </div>

      {/* Learning Modules */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          🎯 Modules d'apprentissage
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {learningModules.map((module) => (
            <Link
              key={module.href}
              href={module.href}
              className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow group"
            >
              <div className="text-4xl mb-4">{module.icon}</div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                {module.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3">{module.description}</p>
              <div className="text-blue-600 text-sm font-medium">
                {module.exercises}
              </div>
            </Link>
          ))}
        </div>
      </div>



      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-6">
          <div className="text-4xl mb-4">🎵</div>
          <h3 className="font-semibold text-lg mb-2">Phonétique française</h3>
          <p className="text-gray-600 text-sm">
            Système unique adapté aux francophones pour une prononciation parfaite
          </p>
        </div>
        <div className="text-center p-6">
          <div className="text-4xl mb-4">🏆</div>
          <h3 className="font-semibold text-lg mb-2">Progression interactive</h3>
          <p className="text-gray-600 text-sm">
            Exercices variés et suivi de progression pour rester motivé
          </p>
        </div>
        <div className="text-center p-6">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="font-semibold text-lg mb-2">Accessible partout</h3>
          <p className="text-gray-600 text-sm">
            Application web qui fonctionne hors ligne sur tous vos appareils
          </p>
        </div>
      </div>
    </div>
  );
}

const learningModules = [
  {
    href: '/prononciation',
    icon: '🎵',
    title: 'Prononciation',
    description: 'Maîtrisez les 4 tons et la phonétique chinoise',
    exercises: 'Exercices tons + initiales/finales'
  },
  {
    href: '/ecoute',
    icon: '👂',
    title: 'Écoute',
    description: 'Développez votre compréhension auditive',
    exercises: 'Entraîneur de tons + dictées'
  },
  {
    href: '/ecriture',
    icon: '✍️',
    title: 'Écriture',
    description: 'Apprenez le pinyin et les caractères',
    exercises: 'Pratique pinyin + calligraphie'
  },
  {
    href: '/lecture',
    icon: '📖',
    title: 'Lecture',
    description: 'Lisez et comprenez les textes chinois',
    exercises: 'Lecteur intégré + analyses'
  }
];