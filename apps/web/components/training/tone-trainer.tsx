'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Check, X } from 'lucide-react';

interface ToneExample {
  character: string;
  pinyin: string;
  tone: number;
  meaning: string;
  audio?: string;
}

const toneExamples: ToneExample[] = [
  { character: '妈', pinyin: 'mā', tone: 1, meaning: 'maman' },
  { character: '麻', pinyin: 'má', tone: 2, meaning: 'chanvre' },
  { character: '马', pinyin: 'mǎ', tone: 3, meaning: 'cheval' },
  { character: '骂', pinyin: 'mà', tone: 4, meaning: 'gronder' },
  {
    character: '吗',
    pinyin: 'ma',
    tone: 0,
    meaning: 'particule interrogative',
  },
  { character: '爸', pinyin: 'bà', tone: 4, meaning: 'papa' },
  { character: '白', pinyin: 'bái', tone: 2, meaning: 'blanc' },
  { character: '百', pinyin: 'bǎi', tone: 3, meaning: 'cent' },
];

const toneColors = {
  1: '#2ECC71', // Vert
  2: '#3498DB', // Bleu
  3: '#9B59B6', // Violet
  4: '#E74C3C', // Rouge
  0: '#7F8C8D', // Gris pour ton neutre
};

const toneNames = {
  1: 'Premier ton (plat)',
  2: 'Deuxième ton (montant)',
  3: 'Troisième ton (descendant-montant)',
  4: 'Quatrième ton (descendant)',
  0: 'Ton neutre',
};

export default function ToneTrainer() {
  const [currentExample, setCurrentExample] = useState<ToneExample | null>(
    null
  );
  const [selectedTone, setSelectedTone] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (gameStarted && !currentExample) {
      nextExample();
    }
  }, [gameStarted, currentExample]);

  const createToneAudio = (tone: number, duration: number = 1.0) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext)();
    }

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    // Fréquence de base
    const baseFreq = 220;
    const now = audioContextRef.current.currentTime;

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.1);
    gainNode.gain.linearRampToValueAtTime(0, now + duration);

    // Modeler les tons avec des courbes de fréquence
    switch (tone) {
      case 1: // Ton plat
        oscillator.frequency.setValueAtTime(baseFreq * 1.3, now);
        break;
      case 2: // Ton montant
        oscillator.frequency.setValueAtTime(baseFreq * 1.0, now);
        oscillator.frequency.linearRampToValueAtTime(
          baseFreq * 1.4,
          now + duration
        );
        break;
      case 3: // Ton descendant-montant
        oscillator.frequency.setValueAtTime(baseFreq * 1.1, now);
        oscillator.frequency.linearRampToValueAtTime(
          baseFreq * 0.8,
          now + duration * 0.5
        );
        oscillator.frequency.linearRampToValueAtTime(
          baseFreq * 1.2,
          now + duration
        );
        break;
      case 4: // Ton descendant
        oscillator.frequency.setValueAtTime(baseFreq * 1.4, now);
        oscillator.frequency.linearRampToValueAtTime(
          baseFreq * 0.8,
          now + duration
        );
        break;
      default: // Ton neutre
        oscillator.frequency.setValueAtTime(baseFreq * 1.0, now);
        break;
    }

    oscillator.type = 'sine';
    oscillator.start(now);
    oscillator.stop(now + duration);
  };

  const playCurrentTone = () => {
    if (currentExample) {
      setIsPlaying(true);
      createToneAudio(currentExample.tone);
      setTimeout(() => setIsPlaying(false), 1000);
    }
  };

  const nextExample = () => {
    const randomIndex = Math.floor(Math.random() * toneExamples.length);
    const randomExample = toneExamples[randomIndex];
    if (randomExample) {
      setCurrentExample(randomExample);
      setSelectedTone(null);
      setShowAnswer(false);
    }
  };

  const handleToneSelection = (tone: number) => {
    if (selectedTone !== null) return;

    setSelectedTone(tone);
    setShowAnswer(true);
    setTotalAttempts((prev) => prev + 1);

    if (tone === currentExample?.tone) {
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
    setSelectedTone(null);
    setShowAnswer(false);
    setGameStarted(false);
  };

  const startGame = () => {
    setGameStarted(true);
    nextExample();
  };

  if (!gameStarted) {
    return (
      <div className="bg-surface rounded-xl shadow-lg border border-trait p-8 max-w-2xl mx-auto text-center">
        {/* Explication des tons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((tone) => (
            <div key={tone} className="border border-trait rounded-lg p-4">
              <div
                className="text-2xl font-bold mb-2"
                style={{ color: toneColors[tone as keyof typeof toneColors] }}
              >
                Ton {tone}
              </div>
              <div className="text-sm text-encre-2">
                {toneNames[tone as keyof typeof toneNames]}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={startGame}
          className="bg-laque hover:bg-laque-fonce text-sur-laque px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
        >
          Commencer
        </button>
      </div>
    );
  }

  const accuracy =
    totalAttempts > 0 ? Math.round((score / totalAttempts) * 100) : 0;

  return (
    <div className="bg-surface rounded-xl shadow-lg border border-trait p-8 max-w-2xl mx-auto">
      {/* Header avec score */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-encre">
            Quel ton entendez-vous ?
          </h2>
          <p className="text-encre-2">
            Score : {score}/{totalAttempts}
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-lien">{accuracy}%</div>
          <div className="text-sm text-encre-2">Précision</div>
        </div>
      </div>

      {currentExample && (
        <>
          {/* Caractère et informations */}
          <div className="text-center mb-8">
            <div className="text-8xl font-hanzi mb-4">
              {currentExample.character}
            </div>
            {showAnswer && (
              <div className="space-y-2">
                <div className="text-2xl font-bold text-encre-2">
                  {currentExample.pinyin}
                </div>
                <div className="text-lg text-encre-2">
                  {currentExample.meaning}
                </div>
                <div
                  className="text-lg font-semibold"
                  style={{
                    color:
                      toneColors[
                        currentExample.tone as keyof typeof toneColors
                      ],
                  }}
                >
                  {toneNames[currentExample.tone as keyof typeof toneNames]}
                </div>
              </div>
            )}
          </div>

          {/* Bouton lecture audio */}
          <div className="text-center mb-8">
            <button
              onClick={playCurrentTone}
              disabled={isPlaying}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                isPlaying
                  ? 'bg-neutre cursor-not-allowed text-sur-laque'
                  : 'bg-laque hover:bg-laque-fonce text-sur-laque'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="inline h-5 w-5 mr-2" />
                  Lecture...
                </>
              ) : (
                <>
                  <Play className="inline h-5 w-5 mr-2" />
                  Écouter
                </>
              )}
            </button>
          </div>

          {/* Sélection des tons */}
          {!showAnswer && (
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              {[1, 2, 3, 4, 0].map((tone) => (
                <button
                  key={tone}
                  onClick={() => handleToneSelection(tone)}
                  disabled={selectedTone !== null}
                  className="p-4 border-2 rounded-lg hover:shadow-md transition-all disabled:cursor-not-allowed"
                  style={{
                    borderColor: toneColors[tone as keyof typeof toneColors],
                    backgroundColor:
                      selectedTone === tone
                        ? toneColors[tone as keyof typeof toneColors] + '20'
                        : 'white',
                  }}
                >
                  <div
                    className="text-2xl font-bold mb-2"
                    style={{
                      color: toneColors[tone as keyof typeof toneColors],
                    }}
                  >
                    Ton {tone === 0 ? 'neutre' : tone}
                  </div>
                  <div className="text-sm text-encre-2">
                    {tone === 1 && '—'}
                    {tone === 2 && '/'}
                    {tone === 3 && 'V'}
                    {tone === 4 && '\\'}
                    {tone === 0 && '•'}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Résultat */}
          {showAnswer && (
            <div className="text-center mb-6">
              {selectedTone === currentExample.tone ? (
                <div className="inline-flex items-center space-x-2 text-ok text-xl font-semibold">
                  <Check className="h-6 w-6" />
                  <span>Correct !</span>
                </div>
              ) : (
                <div className="inline-flex items-center space-x-2 text-alerte text-xl font-semibold">
                  <X className="h-6 w-6" />
                  <span>Incorrect</span>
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
          disabled={!showAnswer}
          className="px-6 py-2 bg-laque hover:bg-laque-fonce disabled:bg-neutre text-sur-laque rounded-lg font-semibold transition-colors"
        >
          Suivant
        </button>
        <button
          onClick={resetGame}
          className="px-4 py-2 bg-neutre hover:bg-neutre-fonce text-sur-laque rounded-lg font-semibold transition-colors"
        >
          <RotateCcw className="inline h-4 w-4 mr-2" />
          Recommencer
        </button>
      </div>
    </div>
  );
}
