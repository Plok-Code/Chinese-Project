import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Culture chinoise - Mandarin Trainer',
  description: 'Découvrez la richesse de la civilisation chinoise à travers articles et ressources',
};

export default function CulturePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">🏮 Culture</h1>
      
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {categories.map((category) => (
          <div key={category.id} className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-3xl mb-4">{category.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{category.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{category.description}</p>
            <div className="text-blue-600 text-sm font-medium">
              {category.articleCount} articles
            </div>
          </div>
        ))}
      </div>

      <section className="bg-white p-8 rounded-xl shadow-sm border">
        <h2 className="text-2xl font-bold mb-6">Articles récents</h2>
        <div className="space-y-6">
          {articles.map((article) => (
            <article key={article.id} className="border-b border-gray-200 last:border-b-0 pb-6 last:pb-0">
              <div className="flex items-start gap-4">
                <div className="text-2xl">{article.emoji}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{article.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{article.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>{article.readTime} min de lecture</span>
                    <span>•</span>
                    <span>{article.category}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

const categories = [
  {
    id: 'histoire',
    icon: '📜',
    title: 'Histoire',
    description: 'Dynasties, événements marquants et personnages historiques',
    articleCount: 25
  },
  {
    id: 'philosophie',
    icon: '☯️',
    title: 'Philosophie',
    description: 'Confucianisme, taoïsme et pensée chinoise',
    articleCount: 18
  },
  {
    id: 'arts',
    icon: '🎨',
    title: 'Arts & Littérature',
    description: 'Calligraphie, peinture, poésie et romans classiques',
    articleCount: 22
  },
  {
    id: 'moderne',
    icon: '🏙️',
    title: 'Chine moderne',
    description: 'Société contemporaine, économie et innovations',
    articleCount: 15
  }
];

const articles = [
  {
    id: 1,
    title: 'Les Quatre Grands Romans Classiques',
    excerpt: 'Découvrez les œuvres fondamentales de la littérature chinoise qui ont façonné la culture populaire.',
    emoji: '📚',
    readTime: 8,
    category: 'Littérature'
  },
  {
    id: 2,
    title: 'La Révolution de l\'Écriture Chinoise',
    excerpt: 'Comment les caractères chinois ont évolué des premiers pictogrammes aux formes modernes.',
    emoji: '✍️',
    readTime: 6,
    category: 'Histoire'
  },
  {
    id: 3,
    title: 'Le Thé dans la Culture Chinoise',
    excerpt: 'Plus qu\'une boisson, le thé est un art de vivre ancré dans les traditions millénaires.',
    emoji: '🍵',
    readTime: 5,
    category: 'Traditions'
  }
];