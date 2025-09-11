import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Crédits - Mandarin Trainer',
  description: 'Remerciements et attributions pour Mandarin Trainer',
};

export default function CreditsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">🙏 Crédits</h1>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Équipe de développement</h2>
          <div className="space-y-4">
            {team.map((member, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">{member.avatar}</span>
                </div>
                <div>
                  <div className="font-semibold">{member.name}</div>
                  <div className="text-gray-600 text-sm">{member.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Technologies utilisées</h2>
          <div className="space-y-3">
            {technologies.map((tech, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="font-medium">{tech.name}</span>
                <span className="text-sm text-gray-600">{tech.purpose}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Sources de données</h2>
          <div className="space-y-4">
            {dataSources.map((source, index) => (
              <div key={index}>
                <div className="font-semibold">{source.name}</div>
                <div className="text-gray-600 text-sm mb-2">{source.description}</div>
                <div className="text-xs text-blue-600">{source.license}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white p-8 rounded-xl shadow-sm border">
          <h2 className="text-2xl font-bold mb-6">Remerciements</h2>
          <div className="space-y-4">
            {acknowledgments.map((ack, index) => (
              <div key={index}>
                <div className="font-semibold">{ack.name}</div>
                <div className="text-gray-600 text-sm">{ack.contribution}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl border">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Version actuelle</h2>
          <div className="text-4xl font-bold text-blue-600 mb-2">v1.0.0</div>
          <div className="text-gray-600">Publié le 11 septembre 2025</div>
        </div>
      </section>
    </div>
  );
}

const team = [
  {
    name: 'Équipe Plok-Code',
    role: 'Développement principal',
    avatar: '👨‍💻'
  },
  {
    name: 'Contributeurs Open Source',
    role: 'Améliorations et corrections',
    avatar: '🌟'
  }
];

const technologies = [
  { name: 'Next.js 14', purpose: 'Framework React' },
  { name: 'TypeScript', purpose: 'Typage statique' },
  { name: 'Tailwind CSS', purpose: 'Styles' },
  { name: 'Radix UI', purpose: 'Composants accessibles' },
  { name: 'Web Audio API', purpose: 'Traitement audio' },
  { name: 'Zustand', purpose: 'Gestion d\'état' },
  { name: 'React Hook Form', purpose: 'Formulaires' },
  { name: 'Framer Motion', purpose: 'Animations' }
];

const dataSources = [
  {
    name: 'HSK Official Word Lists',
    description: 'Listes officielles de vocabulaire HSK',
    license: 'Utilisation éducative'
  },
  {
    name: 'Unicode Consortium',
    description: 'Standards Unicode pour les caractères chinois',
    license: 'Licence Unicode'
  },
  {
    name: 'Pinyin Database',
    description: 'Base de données de transcriptions pinyin',
    license: 'Creative Commons'
  }
];

const acknowledgments = [
  {
    name: 'Communauté sinologique française',
    contribution: 'Validation pédagogique et retours d\'expérience'
  },
  {
    name: 'Professeurs de chinois',
    contribution: 'Conseils méthodologiques et validation du contenu'
  },
  {
    name: 'Beta testeurs',
    contribution: 'Tests utilisateur et amélioration de l\'UX'
  }
];