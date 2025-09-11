import { Metadata } from 'next';
import dynamic from 'next/dynamic';

export const metadata: Metadata = {
  title: 'Écriture - Mandarin Trainer',
  description: 'Maîtrisez l\'écriture du mandarin avec le pinyin et les caractères chinois',
};

// Chargement dynamique pour éviter les problèmes SSR
const PinyinPractice = dynamic(() => import('@/components/training/pinyin-practice'), { ssr: false });

export default function EcriturePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          ✍️ Entraînement à l'Écriture
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Perfectionnez votre écriture du mandarin, du pinyin aux caractères chinois
        </p>
      </div>

      <div className="space-y-12">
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

        {/* Outils supplémentaires à venir */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Outils d'écriture supplémentaires
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">汉</div>
              <h3 className="text-lg font-semibold mb-2">Écriture des caractères</h3>
              <p className="text-gray-600 text-sm mb-4">
                Apprenez l'ordre correct des traits pour écrire les caractères
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-lg font-semibold mb-2">Dictée de caractères</h3>
              <p className="text-gray-600 text-sm mb-4">
                Écrivez les caractères que vous entendez
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🔤</div>
              <h3 className="text-lg font-semibold mb-2">Reconnaissance de caractères</h3>
              <p className="text-gray-600 text-sm mb-4">
                Identifiez et transcrivez des caractères manuscrits
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🖋️</div>
              <h3 className="text-lg font-semibold mb-2">Calligraphie</h3>
              <p className="text-gray-600 text-sm mb-4">
                Perfectionnez votre style d'écriture artistique
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="text-lg font-semibold mb-2">Composition de phrases</h3>
              <p className="text-gray-600 text-sm mb-4">
                Construisez des phrases complètes en chinois
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>

            <div className="text-center p-6 border rounded-lg hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold mb-2">Exercices de grammaire</h3>
              <p className="text-gray-600 text-sm mb-4">
                Pratiquez les structures grammaticales chinoises
              </p>
              <div className="text-blue-600 text-sm font-medium">
                Bientôt disponible
              </div>
            </div>
          </div>
        </section>

        {/* Conseils d'écriture */}
        <section className="bg-green-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-green-900 mb-6 text-center">
            💡 Conseils pour l'entraînement à l'écriture
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-green-800 mb-3">📝 Pratique du Pinyin</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Maîtrisez d'abord les tons avant d'accélérer</li>
                <li>• Pratiquez les combinaisons difficiles (zh, ch, sh)</li>
                <li>• Attention aux tons neutres et changements tonals</li>
                <li>• Utilisez des moyens mnémotechniques</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-green-800 mb-3">汉 Écriture des caractères</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Respectez toujours l'ordre des traits</li>
                <li>• De gauche à droite, de haut en bas</li>
                <li>• Pratiquez régulièrement pour la mémoire musculaire</li>
                <li>• Commencez par les radicaux les plus courants</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}