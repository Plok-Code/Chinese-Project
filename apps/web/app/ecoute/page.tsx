import { Metadata } from 'next';
import dynamic from 'next/dynamic';

export const metadata: Metadata = {
  title: 'Écoute - Mandarin Trainer',
  description: 'Développez votre compréhension auditive du mandarin avec nos outils d\'entraînement',
};

// Chargement dynamique pour éviter les problèmes SSR avec Web Audio API
const ToneTrainer = dynamic(() => import('@/components/training/tone-trainer'), { ssr: false });

export default function EcoutePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          👂 Entraînement à l'Écoute
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Développez votre compréhension auditive et maîtrisez la reconnaissance des tons du mandarin
        </p>
      </div>

      <div className="space-y-12">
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

        {/* Outils supplémentaires à venir */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Outils d'écoute supplémentaires
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🎧</div>
              <h3 className="text-lg font-semibold mb-2">Dictée audio</h3>
              <p className="text-gray-600 text-sm mb-4">
                Écoutez des phrases en mandarin et transcrivez-les
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🗣️</div>
              <h3 className="text-lg font-semibold mb-2">Conversations audio</h3>
              <p className="text-gray-600 text-sm mb-4">
                Dialogues réalistes pour améliorer la compréhension
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-lg font-semibent mb-2">Intonation et rythme</h3>
              <p className="text-gray-600 text-sm mb-4">
                Exercices sur le rythme naturel du mandarin parlé
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>
          </div>
        </section>

        {/* Conseils d'écoute */}
        <section className="bg-blue-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
            💡 Conseils pour l'entraînement à l'écoute
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-blue-800 mb-3">🎯 Reconnaissance des tons</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Écoutez attentivement avant de répondre</li>
                <li>• Concentrez-vous sur la mélodie, pas le son</li>
                <li>• Répétez l'exercice plusieurs fois par jour</li>
                <li>• Visez 80% de réussite avant d'accélérer</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-blue-800 mb-3">👂 Améliorer l'écoute</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Écoutez du contenu natif régulièrement</li>
                <li>• Commencez par des vitesses lentes</li>
                <li>• Utilisez des écouteurs de qualité</li>
                <li>• Pratiquez dans un environnement calme</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}