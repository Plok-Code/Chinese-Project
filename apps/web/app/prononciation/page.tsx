import { Metadata } from 'next';
import Script from 'next/script';
import CharacterReader from '@/components/reader/character-reader';

export const metadata: Metadata = {
  title: 'Prononciation chinoise - Mandarin Trainer',
  description: 'Apprenez les tons, initiales et finales du mandarin avec exercices interactifs',
};

export default function PrononciationPage() {
  return (
    <>
      <Script src="/data_hsk3.js" strategy="beforeInteractive" />
      <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          🎵 Entraînement à la Prononciation
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Maîtrisez les sons du mandarin avec métronome, choix de tons et analyse des caractères
        </p>
      </div>

      {/* Character Reader avec métronome et outils de prononciation */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">
          🎯 Entraîneur de prononciation interactif
        </h2>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
          Choisissez le nombre de caractères, les tons à travailler, et utilisez le métronome 
          pour perfectionner votre prononciation du mandarin.
        </p>
        <CharacterReader />
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        <h2 className="text-2xl font-bold mb-6">Les 4 tons du mandarin</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {tones.map((tone) => (
            <div key={tone.number} className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold mb-2" style={{ color: tone.color }}>
                Ton {tone.number}
              </div>
              <div className="text-3xl mb-2">{tone.symbol}</div>
              <div className="font-medium mb-1">{tone.name}</div>
              <div className="text-sm text-gray-600 mb-3">{tone.description}</div>
              <div className="text-lg font-hanzi">{tone.example}</div>
              <div className="text-sm text-gray-500">{tone.meaning}</div>
            </div>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}

const modules = [
  {
    id: 'initiales',
    icon: '🗣️',
    title: 'Initiales',
    description: 'Consonnes de début de syllabe',
    lessonCount: 21
  },
  {
    id: 'finales',
    icon: '🎼',
    title: 'Finales',
    description: 'Voyelles et groupes vocaliques',
    lessonCount: 38
  },
  {
    id: 'tons',
    icon: '🎵',
    title: 'Tons',
    description: 'Les 4 tons + ton neutre',
    lessonCount: 12
  },
  {
    id: 'sandhi',
    icon: '🔗',
    title: 'Sandhi',
    description: 'Modifications tonales en contexte',
    lessonCount: 6
  }
];

const tones = [
  {
    number: 1,
    symbol: '—',
    name: 'Plat',
    description: 'Hauteur constante',
    example: '妈',
    meaning: 'maman',
    color: '#2ECC71'
  },
  {
    number: 2,
    symbol: '/',
    name: 'Montant',
    description: 'Du grave à l\'aigu',
    example: '麻',
    meaning: 'chanvre',
    color: '#3498DB'
  },
  {
    number: 3,
    symbol: 'V',
    name: 'Descendant-montant',
    description: 'Descend puis remonte',
    example: '马',
    meaning: 'cheval',
    color: '#9B59B6'
  },
  {
    number: 4,
    symbol: '\\',
    name: 'Descendant',
    description: 'De l\'aigu au grave',
    example: '骂',
    meaning: 'gronder',
    color: '#E74C3C'
  }
];