import { Metadata } from 'next';
import { LanguageSwitcher } from '@/components/ui/language-switcher';

export const metadata: Metadata = {
  title: 'Paramètres - Mandarin Trainer',
  description: 'Configurez votre expérience d\'apprentissage du mandarin',
};

export default function ParametresPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          ⚙️ Paramètres
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Personnalisez votre expérience d'apprentissage du mandarin
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Section Langue */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            🌍 Langue de l'interface
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Choisir la langue</h3>
              <p className="text-gray-600 text-sm">
                Sélectionnez la langue de l'interface de l'application
              </p>
            </div>
            <LanguageSwitcher />
          </div>
        </section>

        {/* Section Préférences d'apprentissage */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            🎯 Préférences d'apprentissage
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Affichage des tons</h3>
                <p className="text-gray-600 text-sm">
                  Afficher les marques tonales sur les caractères pinyin
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Audio automatique</h3>
                <p className="text-gray-600 text-sm">
                  Lire automatiquement la prononciation lors de l'affichage des caractères
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Mode sombre</h3>
                <p className="text-gray-600 text-sm">
                  Activer le thème sombre pour réduire la fatigue oculaire
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Section Notifications */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            🔔 Notifications et rappels
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Rappels quotidiens</h3>
                <p className="text-gray-600 text-sm">
                  Recevoir une notification pour pratiquer chaque jour
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="py-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Heure de rappel</h3>
                  <p className="text-gray-600 text-sm">
                    Choisir l'heure du rappel quotidien
                  </p>
                </div>
                <input 
                  type="time" 
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue="19:00"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section Statistiques et données */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            📊 Données et statistiques
          </h2>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Progression sauvegardée</h3>
              <p className="text-gray-600 text-sm mb-3">
                Vos exercices et scores sont automatiquement sauvegardés localement
              </p>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Exporter mes données
              </button>
            </div>
            
            <div className="p-4 bg-red-50 rounded-lg">
              <h3 className="font-semibold text-red-800 mb-2">Réinitialiser les données</h3>
              <p className="text-gray-600 text-sm mb-3">
                Supprimer toutes les données de progression sauvegardées
              </p>
              <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                Réinitialiser tout
              </button>
            </div>
          </div>
        </section>

        {/* Section À propos */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            ℹ️ À propos
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Version de l'application</h3>
              <p className="text-gray-600 text-sm">Mandarin Trainer v1.0.0</p>
            </div>
            
            <div className="flex gap-4 pt-4 border-t border-gray-100">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Conditions d'utilisation
              </button>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Politique de confidentialité
              </button>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Nous contacter
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}