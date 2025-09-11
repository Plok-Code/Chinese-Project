'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from '@/lib/hooks/useTranslation';

export default function HomePage() {
  const { t } = useTranslation();

  const sections = [
    {
      href: '/prononciation',
      icon: '🎵',
      title: t('navigation.pronunciation'),
      description: 'Maîtrisez les tons, initiales et finales du mandarin'
    },
    {
      href: '/lecture',
      icon: '📖',
      title: t('navigation.reading'),
      description: 'Du pinyin aux caractères : progression naturelle'
    },
    {
      href: '/culture',
      icon: '🏮',
      title: t('navigation.culture'),
      description: 'Découvrez la richesse de la civilisation chinoise'
    },
    {
      href: '/guide',
      icon: '🗺️',
      title: t('navigation.guide'),
      description: 'Ressources et méthodes pour bien commencer'
    },
  ];

  const features = [
    {
      icon: '🇫🇷',
      title: t('homepage.features.phonetics.title'),
      description: t('homepage.features.phonetics.description')
    },
    {
      icon: '🎧',
      title: t('homepage.features.audio.title'),
      description: t('homepage.features.audio.description')
    },
    {
      icon: '📱',
      title: t('homepage.features.pwa.title'),
      description: t('homepage.features.pwa.description')
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {t('homepage.title')}
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          {t('homepage.subtitle')}
        </p>
        <div className="text-6xl mb-8">🇨🇳</div>
      </section>

      {/* Main Sections */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {sections.map((section) => (
          <Link 
            key={section.href}
            href={section.href}
            className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-blue-300"
          >
            <div className="text-3xl mb-4">{section.icon}</div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600">
              {section.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              {section.description}
            </p>
            <div className="flex items-center text-blue-600 text-sm font-medium">
              {t('homepage.discover')} <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </section>

      {/* Features Preview */}
      <section className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold text-center mb-8">
          {t('homepage.whyTitle')}
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}