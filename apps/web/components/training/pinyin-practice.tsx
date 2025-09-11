'use client';

import { useState, useEffect } from 'react';
import { Shuffle, Check, X, RotateCcw } from 'lucide-react';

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
  { character: '哥', pinyin: 'gē', meaning: 'grand frère', category: 'initials' },
  { character: '姐', pinyin: 'jiě', meaning: 'grande sœur', category: 'initials' },
  { character: '弟', pinyin: 'dì', meaning: 'petit frère', category: 'initials' },
  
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
  initials: { name: 'Initiales', icon: '🗣️', color: 'bg-blue-500' },
  finals: { name: 'Finales', icon: '🎼', color: 'bg-purple-500' },
  tones: { name: 'Tons', icon: '🎵', color: 'bg-red-500' }
};

export default function PinyinPractice() {
  const [currentExample, setCurrentExample] = useState<PinyinExample | null>(null);
  const [userInput, setUserInput] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [gameStarted, setGameStarted] = useState(false);

  const getFilteredExamples = () => {
    if (selectedCategory === 'all') return pinyinExamples;
    return pinyinExamples.filter(example => example.category === selectedCategory);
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
    setTotalAttempts(prev => prev + 1);

    const normalizedInput = userInput.trim().toLowerCase();
    const normalizedAnswer = currentExample.pinyin.toLowerCase();
    
    if (normalizedInput === normalizedAnswer) {
      setScore(prev => prev + 1);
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

  const accuracy = totalAttempts > 0 ? Math.round((score / totalAttempts) * 100) : 0;

  if (!gameStarted) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Pratique du Pinyin
          </h2>
          <p className="text-gray-600 text-lg">
            Regardez le caractère chinois et tapez sa transcription pinyin
          </p>
        </div>

        {/* Sélection de catégorie */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-center">
            Choisissez votre focus
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-gray-600 text-white border-gray-600'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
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
                    ? `${category.color} text-white border-transparent`
                    : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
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
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Commencer la pratique
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Pratique du Pinyin</h2>
          <p className="text-gray-600">
            Catégorie: {selectedCategory === 'all' ? 'Toutes' : categories[selectedCategory as keyof typeof categories]?.name}
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-blue-600">{accuracy}%</div>
          <div className="text-sm text-gray-600">{score}/{totalAttempts}</div>
        </div>
      </div>

      {currentExample && (
        <>
          {/* Caractère */}
          <div className="text-center mb-8">
            <div className="text-8xl font-hanzi mb-4 text-gray-800">
              {currentExample.character}
            </div>
            {showAnswer && (
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-600">
                  {currentExample.pinyin}
                </div>
                <div className="text-lg text-gray-600">
                  {currentExample.meaning}
                </div>
              </div>
            )}
          </div>

          {/* Zone de saisie */}
          {!showAnswer && (
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tapez le pinyin:
              </label>
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 p-3 border-2 border-gray-300 rounded-lg text-center text-lg focus:border-blue-500 focus:outline-none"
                  placeholder="Ex: mā, má, mǎ, mà"
                  autoFocus
                />
                <button
                  onClick={checkAnswer}
                  disabled={!userInput.trim()}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
                >
                  Vérifier
                </button>
              </div>
              
              <div className="mt-2 text-sm text-gray-500 text-center">
                💡 Conseil: Utilisez les accents ā, á, ǎ, à pour les tons
              </div>
            </div>
          )}

          {/* Résultat */}
          {showAnswer && (
            <div className="text-center mb-6">
              {userInput.trim().toLowerCase() === currentExample.pinyin.toLowerCase() ? (
                <div className="flex items-center justify-center space-x-2 text-green-600 text-xl font-semibold">
                  <Check className="h-6 w-6" />
                  <span>Correct ! 🎉</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2 text-red-600 text-xl font-semibold">
                    <X className="h-6 w-6" />
                    <span>Pas tout à fait</span>
                  </div>
                  <div className="text-gray-600">
                    Votre réponse: <span className="font-mono">{userInput || '(vide)'}</span>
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
          className="flex items-center space-x-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
        >
          <Shuffle className="h-4 w-4" />
          <span>Suivant</span>
        </button>
        
        <button
          onClick={resetGame}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Recommencer</span>
        </button>
      </div>

      {/* Aide pour les accents */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">🎵 Aide pour les tons:</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          <div><span className="font-mono">ā</span> = Ton 1</div>
          <div><span className="font-mono">á</span> = Ton 2</div>
          <div><span className="font-mono">ǎ</span> = Ton 3</div>
          <div><span className="font-mono">à</span> = Ton 4</div>
        </div>
        <div className="mt-2 text-xs text-blue-700">
          Sur mobile/tablette, maintenez appuyé la voyelle pour voir les options d'accents
        </div>
      </div>
    </div>
  );
}