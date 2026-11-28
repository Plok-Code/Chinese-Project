'use client';

import { useState } from 'react';
import { Shuffle, Check, X, RotateCcw } from 'lucide-react';
import { memePinyin } from '@/lib/kapian/pinyin';

interface PinyinExample {
  character: string;
  pinyin: string;
  meaning: string;
  category: 'initials' | 'finals' | 'tones';
}

const pinyinExamples: PinyinExample[] = [
  // Initiales
  { character: '爸', pinyin: 'bà', meaning: 'papa', category: 'initials' },
  { character: '妈', pinyin: 'mā', meaning: 'maman', category: 'initials' },
  {
    character: '哥',
    pinyin: 'gē',
    meaning: 'grand frère',
    category: 'initials',
  },
  {
    character: '姐',
    pinyin: 'jiě',
    meaning: 'grande sœur',
    category: 'initials',
  },
  {
    character: '弟',
    pinyin: 'dì',
    meaning: 'petit frère',
    category: 'initials',
  },

  // Finales
  { character: '爱', pinyin: 'ài', meaning: 'amour', category: 'finals' },
  { character: '好', pinyin: 'hǎo', meaning: 'bon', category: 'finals' },
  { character: '美', pinyin: 'měi', meaning: 'beau', category: 'finals' },
  { character: '学', pinyin: 'xué', meaning: 'étudier', category: 'finals' },
  { character: '说', pinyin: 'shuō', meaning: 'parler', category: 'finals' },

  // Tons complexes
  { character: '老', pinyin: 'lǎo', meaning: 'vieux', category: 'tones' },
  { character: '小', pinyin: 'xiǎo', meaning: 'petit', category: 'tones' },
  { character: '大', pinyin: 'dà', meaning: 'grand', category: 'tones' },
  { character: '新', pinyin: 'xīn', meaning: 'nouveau', category: 'tones' },
  { character: '旧', pinyin: 'jiù', meaning: 'ancien', category: 'tones' },
];

const categories = {
  initials: { name: 'Initiales', icon: '🗣️', color: 'bg-laque' },
  finals: { name: 'Finales', icon: '🎼', color: 'bg-or' },
  tones: { name: 'Tons', icon: '🎵', color: 'bg-laque-fonce' },
};

export default function PinyinPractice() {
  const [currentExample, setCurrentExample] = useState<PinyinExample | null>(
    null
  );
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [gameStarted, setGameStarted] = useState(false);

  const getFilteredExamples = () => {
    if (selectedCategory === 'all') return pinyinExamples;
    return pinyinExamples.filter(
      (example) => example.category === selectedCategory
    );
  };

  const nextExample = () => {
    const examples = getFilteredExamples();
    if (examples.length > 0) {
      const randomIndex = Math.floor(Math.random() * examples.length);
      const randomExample = examples[randomIndex];
      if (randomExample) {
        setCurrentExample(randomExample);
        setUserInput('');
        setShowAnswer(false);
      }
    }
  };

  const checkAnswer = () => {
    if (!currentExample || !userInput.trim()) return;

    setShowAnswer(true);
    setTotalAttempts((prev) => prev + 1);

    if (memePinyin(userInput, currentExample.pinyin)) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      nextExample();
    }, 2000);
  };

  const resetGame = () => {
    setScore(0);
    setTotalAttempts(0);
    setCurrentExample(null);
    setUserInput('');
    setShowAnswer(false);
    setGameStarted(false);
  };

  const startGame = () => {
    setGameStarted(true);
    nextExample();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !showAnswer) {
      checkAnswer();
    }
  };

  const accuracy =
    totalAttempts > 0 ? Math.round((score / totalAttempts) * 100) : 0;

  if (!gameStarted) {
    return (
      <div className="bg-surface rounded-xl shadow-lg border border-trait p-8 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-encre-2 text-lg">
            Un caractère s&apos;affiche : tapez sa prononciation en pinyin.
          </p>
        </div>

        {/* Sélection de catégorie */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-center">
            Que voulez-vous travailler ?
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-neutre text-sur-laque border-trait'
                  : 'bg-surface text-encre-2 border-trait hover:border-trait'
              }`}
            >
              <div className="text-xl mb-1">🎯</div>
              Tout
            </button>
            {Object.entries(categories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                  selectedCategory === key
                    ? `${category.color} text-sur-laque border-transparent`
                    : 'bg-surface text-encre-2 border-trait hover:border-trait'
                }`}
              >
                <div className="text-xl mb-1">{category.icon}</div>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={startGame}
            className="bg-laque hover:bg-laque-fonce text-sur-laque px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Commencer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl shadow-lg border border-trait p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-encre">
            Comment se lit ce caractère ?
          </h2>
          <p className="text-encre-2">
            Catégorie :{' '}
            {selectedCategory === 'all'
              ? 'Toutes'
              : categories[selectedCategory as keyof typeof categories]?.name}
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-lien">{accuracy}%</div>
          <div className="text-sm text-encre-2">
            {score}/{totalAttempts}
          </div>
        </div>
      </div>

      {currentExample && (
        <>
          {/* Caractère */}
          <div className="text-center mb-8">
            <div className="text-8xl font-hanzi mb-4 text-encre">
              {currentExample.character}
            </div>
            {showAnswer && (
              <div className="space-y-2">
                <div className="text-2xl font-bold text-lien">
                  {currentExample.pinyin}
                </div>
                <div className="text-lg text-encre-2">
                  {currentExample.meaning}
                </div>
              </div>
            )}
          </div>

          {/* Zone de saisie */}
          {!showAnswer && (
            <div className="mb-8">
              <label
                htmlFor="saisie-pinyin"
                className="block text-sm font-medium text-encre-2 mb-2"
              >
                Tapez le pinyin
              </label>
              <div className="flex space-x-4">
                <input
                  id="saisie-pinyin"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="flex-1 p-3 border-2 border-trait rounded-lg text-center text-lg focus:border-laque focus:outline-none"
                  placeholder="mā ou ma1"
                  autoFocus
                />
                <button
                  onClick={checkAnswer}
                  disabled={!userInput.trim()}
                  className="px-6 py-3 bg-laque hover:bg-laque-fonce disabled:bg-neutre text-sur-laque rounded-lg font-semibold transition-colors"
                >
                  Vérifier
                </button>
              </div>

              <div className="mt-2 text-sm text-encre-2 text-center">
                Avec un accent, mā, ou avec un chiffre, ma1. Le ü s’écrit aussi
                v : lü ou lv4.
              </div>
            </div>
          )}

          {/* Résultat */}
          {showAnswer && (
            <div className="text-center mb-6">
              {memePinyin(userInput, currentExample.pinyin) ? (
                <div className="flex items-center justify-center space-x-2 text-ok text-xl font-semibold">
                  <Check className="h-6 w-6" />
                  <span>Correct !</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2 text-alerte text-xl font-semibold">
                    <X className="h-6 w-6" />
                    <span>Pas tout à fait</span>
                  </div>
                  <div className="text-encre-2">
                    Votre réponse :{' '}
                    <span className="font-mono">{userInput || '(vide)'}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Contrôles */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={nextExample}
          className="flex items-center space-x-2 px-6 py-2 bg-laque hover:bg-laque-fonce text-sur-laque rounded-lg font-semibold transition-colors"
        >
          <Shuffle className="h-4 w-4" />
          <span>Suivant</span>
        </button>

        <button
          onClick={resetGame}
          className="flex items-center space-x-2 px-4 py-2 bg-neutre hover:bg-neutre-fonce text-sur-laque rounded-lg font-semibold transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Recommencer</span>
        </button>
      </div>

      {/* Aide pour les accents */}
      <div className="mt-8 p-4 bg-papier-2 rounded-lg">
        <h4 className="font-semibold text-lien mb-2">Les tons en pinyin</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          <div>
            <span className="font-mono">ā</span> ou a1 : premier ton
          </div>
          <div>
            <span className="font-mono">á</span> ou a2 : deuxième ton
          </div>
          <div>
            <span className="font-mono">ǎ</span> ou a3 : troisième ton
          </div>
          <div>
            <span className="font-mono">à</span> ou a4 : quatrième ton
          </div>
        </div>
        <div className="mt-2 text-xs text-lien">
          Sur téléphone, un appui long sur la voyelle propose souvent les
          accents. Les chiffres marchent partout.
        </div>
      </div>
    </div>
  );
}
