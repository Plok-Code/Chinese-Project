import { Metadata } from 'next';
import dynamic from 'next/dynamic';

export const metadata: Metadata = {
  title: 'Outils d\'entraînement - Mandarin Trainer',
  description: 'Métronome, entraîneur de tons et autres outils pour perfectionner votre mandarin',
};

// Chargement dynamique pour éviter les problèmes SSR avec Web Audio API
const Metronome = dynamic(() => import('@/components/training/metronome'), { ssr: false });
const ToneTrainer = dynamic(() => import('@/components/training/tone-trainer'), { ssr: false });
const PinyinPractice = dynamic(() => import('@/components/training/pinyin-practice'), { ssr: false });

export default function EntrainementPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          🎯 Outils d'Entraînement
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Perfectionnez votre mandarin avec nos outils interactifs d'entraînement
        </p>
      </div>

      <div className="space-y-12">
        {/* Section Métronome */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Métronome</h2>
            <p className="text-gray-600">
              Travaillez votre rythme de prononciation avec un tempo régulier
            </p>
          </div>
          <Metronome />
        </section>

        {/* Section Entraîneur de Tons */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Entraîneur de Tons</h2>
            <p className="text-gray-600">
              Développez votre reconnaissance des 4 tons du mandarin
            </p>
          </div>
          <ToneTrainer />
        </section>

        {/* Section Pratique du Pinyin */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Pratique du Pinyin</h2>
            <p className="text-gray-600">
              Entraînez-vous à la transcription phonétique du mandarin
            </p>
          </div>
          <PinyinPractice />
        </section>

        {/* Section Outils supplémentaires */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Outils supplémentaires
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🎤</div>
              <h3 className="text-lg font-semibold mb-2">Enregistreur vocal</h3>
              <p className="text-gray-600 text-sm mb-4">
                Enregistrez-vous et comparez avec la prononciation native
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-semibold mb-2">Analyse de progression</h3>
              <p className="text-gray-600 text-sm mb-4">
                Suivez vos progrès avec des statistiques détaillées
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🎮</div>
              <h3 className="text-lg font-semibold mb-2">Jeux d'entraînement</h3>
              <p className="text-gray-600 text-sm mb-4">
                Apprenez en vous amusant avec nos mini-jeux
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-lg font-semibold mb-2">Répétition espacée</h3>
              <p className="text-gray-600 text-sm mb-4">
                Système intelligent de révision pour mémoriser durablement
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-lg font-semibold mb-2">Mode multi-joueurs</h3>
              <p className="text-gray-600 text-sm mb-4">
                Défiez d'autres apprenants dans des exercices collaboratifs
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold mb-2">Défis quotidiens</h3>
              <p className="text-gray-600 text-sm mb-4">
                Nouveaux défis chaque jour pour maintenir la motivation
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>
          </div>
        </section>

        {/* Conseils d'utilisation */}
        <section className="bg-blue-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
            💡 Conseils d'entraînement
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-blue-800 mb-3">🎵 Avec le métronome</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Commencez lentement (60-80 BPM)</li>
                <li>• Prononcez chaque syllabe sur un battement</li>
                <li>• Augmentez progressivement le tempo</li>
                <li>• Gardez la régularité même en accélérant</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-blue-800 mb-3">🎯 Avec l'entraîneur de tons</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Écoutez attentivement avant de répondre</li>
                <li>• Concentrez-vous sur la mélodie, pas le son</li>
                <li>• Répétez l'exercice plusieurs fois par jour</li>
                <li>• Visez 80% de réussite avant d'accélérer</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}