'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, Volume2, RotateCcw, Copy, Target } from 'lucide-react';

// Types pour les données HSK
interface HSKWord {
  simplified: string;
  pinyin_marks: string;
  tones_pattern: string;
}

interface Syllable {
  char: string;
  pinyin: string;
  tone: number;
  boundary: 'none' | 'word-end';
}

// Configuration de timing
const TIMING_PROFILE = {
  wTone: { 1: 1.00, 2: 1.10, 3: 1.40, 4: 0.86, 0: 0.55 } as { [key: number]: number },
  wBoundary: { wordEnd: 0.05, phraseEnd: 0.20 }
};

type ViewMode = 'N1' | 'N2' | 'N3' | 'N4';
type TimingMode = 'grid' | 'elastic';

interface ReaderState {
  isPlaying: boolean;
  bpm: number;
  length: number;
  view: ViewMode;
  timing: TimingMode;
  applySandhi: boolean;
  allowedTones: { [key: number]: boolean };
  sequence: Syllable[];
  currentSyllableIndex: number;
  metroVolume: number;
}

export default function CharacterReader() {
  const [state, setState] = useState<ReaderState>({
    isPlaying: false,
    bpm: 120,
    length: 32,
    view: 'N2',
    timing: 'elastic',
    applySandhi: true,
    allowedTones: { 1: true, 2: true, 3: true, 4: true, 0: false },
    sequence: [],
    currentSyllableIndex: -1,
    metroVolume: 0.95
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const metronomeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const elasticTimerRef = useRef<NodeJS.Timeout | null>(null);
  const beatIndicatorRef = useRef<HTMLDivElement>(null);
  const readerRef = useRef<HTMLDivElement>(null);
  const tapTimesRef = useRef<number[]>([]);

  // Données HSK (chargées depuis le script)
  const [hskWords, setHskWords] = useState<HSKWord[]>([]);

  // Chargement des données HSK
  useEffect(() => {
    const loadHSKData = () => {
      if (typeof window !== 'undefined' && (window as any).HSK_WORDS) {
        const words = (window as any).HSK_WORDS;
        console.log('HSK_WORDS trouvées:', words.length, 'mots');
        
        // Analyser les types de mots
        const multiSyllables = words.filter((w: any) => w.tones_pattern.includes('-'));
        const singleSyllables = words.filter((w: any) => !w.tones_pattern.includes('-'));
        console.log('Mots multi-syllabes:', multiSyllables.length);
        console.log('Mots mono-syllabe:', singleSyllables.length);
        console.log('Exemples multi-syllabes:', multiSyllables.slice(0, 5).map((w: any) => `${w.simplified} (${w.tones_pattern})`));
        
        setHskWords(words);
      } else {
        console.log('HSK_WORDS non trouvées, utilisation du fallback');
        // Fallback data avec plus de mots multi-syllabes
        setHskWords([
          { simplified: '你好', pinyin_marks: 'nǐ hǎo', tones_pattern: '3-3' },
          { simplified: '中国', pinyin_marks: 'zhōng guó', tones_pattern: '1-2' },
          { simplified: '老师', pinyin_marks: 'lǎo shī', tones_pattern: '3-1' },
          { simplified: '妈妈', pinyin_marks: 'mā ma', tones_pattern: '1-0' },
          { simplified: '谢谢', pinyin_marks: 'xiè xie', tones_pattern: '4-0' },
          { simplified: '北京大学', pinyin_marks: 'běi jīng dà xué', tones_pattern: '3-1-4-2' },
          { simplified: '电脑', pinyin_marks: 'diàn nǎo', tones_pattern: '4-3' },
          { simplified: '手机', pinyin_marks: 'shǒu jī', tones_pattern: '3-1' }
        ]);
      }
    };

    // Essai de chargement immédiat
    loadHSKData();

    // Si pas encore disponible, essayer après plusieurs délais
    const timer1 = setTimeout(loadHSKData, 100);
    const timer2 = setTimeout(loadHSKData, 500);
    const timer3 = setTimeout(loadHSKData, 1000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  // Audio Context Setup
  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContext();
    }
    return audioContextRef.current;
  }, []);

  const getGainNode = useCallback(() => {
    const audioContext = getAudioContext();
    if (!gainNodeRef.current) {
      gainNodeRef.current = audioContext.createGain();
      gainNodeRef.current.gain.value = state.metroVolume;
      gainNodeRef.current.connect(audioContext.destination);
    }
    return gainNodeRef.current;
  }, [state.metroVolume]);

  // Métronome avec callback pour surlignage
  const playMetronomeClick = useCallback((shouldHighlight = false) => {
    const audioContext = getAudioContext();
    const gainNode = getGainNode();
    
    const oscillator = audioContext.createOscillator();
    const clickGain = audioContext.createGain();
    
    oscillator.frequency.value = 1000;
    oscillator.type = 'sine';
    
    clickGain.gain.setValueAtTime(1, audioContext.currentTime);
    clickGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);
    
    oscillator.connect(clickGain);
    clickGain.connect(gainNode);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.06);

    // Animation visuelle du beat indicator
    if (beatIndicatorRef.current) {
      beatIndicatorRef.current.classList.add('mandarin-beat-active');
      setTimeout(() => {
        if (beatIndicatorRef.current) {
          beatIndicatorRef.current.classList.remove('mandarin-beat-active');
        }
      }, 80);
    }

    // Surlignage en mode grille
    if (shouldHighlight && state.sequence.length > 0) {
      setState(prev => {
        const newIndex = (prev.currentSyllableIndex + 1) % state.sequence.length;
        setActiveSyllable(newIndex);
        return { ...prev, currentSyllableIndex: newIndex };
      });
    }
  }, [getAudioContext, getGainNode, state.sequence.length]);

  // Mettre en surbrillance la syllabe active
  const setActiveSyllable = useCallback((index: number) => {
    if (!readerRef.current) return;

    const previousActive = readerRef.current.querySelector('.mandarin-syllable.active');
    if (previousActive) {
      previousActive.classList.remove('active');
    }

    if (index >= 0) {
      const currentSyllable = readerRef.current.querySelector(`[data-idx="${index}"]`);
      if (currentSyllable) {
        currentSyllable.classList.add('active');
      }
    }
  }, []);

  // Conversion des mots HSK en syllabes
  const wordToSyllables = useCallback((word: HSKWord): Syllable[] => {
    const marks = word.pinyin_marks.trim().split(/\s+/);
    const tones = word.tones_pattern.split('-').map(n => parseInt(n, 10));
    const chars = [...word.simplified];
    
    const syllables: Syllable[] = [];
    
    for (let i = 0; i < tones.length; i++) {
      syllables.push({
        char: chars[i] || '',
        pinyin: marks[i] || '',
        tone: Number.isFinite(tones[i]) ? (tones[i] ?? 0) : 0,
        boundary: i === tones.length - 1 ? 'word-end' : 'none'
      });
    }
    
    return syllables;
  }, []);

  // Application du sandhi
  const applySandhiRules = useCallback((sequence: Syllable[]): Syllable[] => {
    if (!state.applySandhi) return sequence;
    
    const result = sequence.map(s => ({ ...s }));
    
    // Règle du sandhi pour les tons 3 consécutifs
    for (let i = 0; i < result.length - 1; i++) {
      if (result[i]?.tone === 3 && result[i + 1]?.tone === 3) {
        result[i]!.tone = 2;
      }
    }
    
    return result;
  }, [state.applySandhi]);

  // Génération de la séquence
  const generateSequence = useCallback(() => {
    const activeTones = new Set(
      Object.keys(state.allowedTones)
        .filter(t => state.allowedTones[parseInt(t)])
        .map(Number)
    );

    if (activeTones.size === 0) {
      setState(prev => ({ ...prev, sequence: [] }));
      return;
    }

    // Utiliser TOUS les mots HSK, le filtrage se fera au niveau des syllabes
    const validWords = hskWords.length > 0 ? hskWords : [];

    if (validWords.length === 0) {
      setState(prev => ({ ...prev, sequence: [] }));
      return;
    }

    const sequence: Syllable[] = [];
    let attempts = 0;
    const maxAttempts = state.length * 10; // Éviter les boucles infinies
    
    // Priorité aux mots multi-syllabes pour plus de variété
    const multiSyllabeWords = validWords.filter(w => w.tones_pattern.includes('-'));
    const singleSyllabeWords = validWords.filter(w => !w.tones_pattern.includes('-'));
    
    console.log(`Génération séquence: ${multiSyllabeWords.length} mots multi-syllabes, ${singleSyllabeWords.length} mono-syllabes`);
    
    while (sequence.length < state.length && attempts < maxAttempts) {
      attempts++;
      
      // 70% de chance de choisir un mot multi-syllabe si disponible
      const useMultiSyllable = multiSyllabeWords.length > 0 && Math.random() < 0.7;
      const wordList = useMultiSyllable ? multiSyllabeWords : singleSyllabeWords.length > 0 ? singleSyllabeWords : validWords;
      
      const randomWord = wordList[Math.floor(Math.random() * wordList.length)];
      if (randomWord) {
        const syllables = wordToSyllables(randomWord);
        console.log(`Mot choisi: ${randomWord.simplified} (${syllables.length} syllabes) - ${syllables.map(s => s.tone).join('-')}`);
        
        // Ajouter toutes les syllabes du mot
        for (const syllable of syllables) {
          if (sequence.length >= state.length) break;
          // Filtrer seulement si le ton de cette syllabe spécifique est autorisé
          if (activeTones.has(syllable.tone)) {
            sequence.push(syllable);
          }
        }
      }
    }

    // Si pas assez de syllabes trouvées avec le filtre, relaxer les contraintes
    if (sequence.length < state.length && validWords.length > 0) {
      console.log(`Seulement ${sequence.length} syllabes trouvées avec filtrage, ajout de syllabes supplémentaires`);
      while (sequence.length < state.length) {
        const randomWord = validWords[Math.floor(Math.random() * validWords.length)];
        if (randomWord) {
          const syllables = wordToSyllables(randomWord);
          for (const syllable of syllables) {
            if (sequence.length >= state.length) break;
            sequence.push(syllable);
          }
        }
      }
    }

    const finalSequence = sequence.slice(0, state.length);
    setState(prev => ({ ...prev, sequence: finalSequence, currentSyllableIndex: -1 }));
  }, [hskWords, state.allowedTones, state.length, wordToSyllables]);

  // Rendu de la séquence
  const renderSequence = useCallback((sequence: Syllable[]) => {
    if (!readerRef.current || sequence.length === 0) return;

    const renderedSequence = applySandhiRules(sequence);
    
    const html = renderedSequence.map((syllable, index) => {
      let content = '';
      let className = `mandarin-syllable tone-${syllable.tone}`;
      
      // Ajouter classe pour espacement différentiel
      if (syllable.boundary === 'word-end') {
        className += ' word-end';
      }

      switch (state.view) {
        case 'N1':
          content = `${syllable.pinyin}<br><small>[aide fr]</small>`;
          break;
        case 'N2':
          content = syllable.pinyin;
          break;
        case 'N3':
          content = `${syllable.char}<br><small>${syllable.pinyin}</small>`;
          break;
        case 'N4':
          content = syllable.char;
          break;
      }

      return `<span class="${className}" data-tone="${syllable.tone}" data-idx="${index}">${content}</span>`;
    }).join('');

    readerRef.current.innerHTML = html;
  }, [state.view, applySandhiRules]);

  // Timing élastique
  const startElasticTiming = useCallback((sequence: Syllable[]) => {
    if (elasticTimerRef.current) {
      clearTimeout(elasticTimerRef.current);
    }

    const renderedSequence = applySandhiRules(sequence);
    let currentIndex = state.currentSyllableIndex;

    const tick = () => {
      currentIndex = (currentIndex + 1) % renderedSequence.length;
      
      // Jouer le son métronome et surligner immédiatement
      playMetronomeClick();
      setActiveSyllable(currentIndex);
      setState(prev => ({ ...prev, currentSyllableIndex: currentIndex }));

      const syllable = renderedSequence[currentIndex];
      if (!syllable) return;
      
      const baseTime = 60000 / state.bpm;
      const toneWeight = TIMING_PROFILE.wTone[syllable.tone] ?? 1.0;
      const boundaryWeight = syllable.boundary === 'word-end' 
        ? TIMING_PROFILE.wBoundary.wordEnd 
        : 0;
      
      let duration = baseTime * toneWeight * (1 + boundaryWeight);
      if (syllable.tone === 0) {
        duration = Math.max(duration, 100);
      }

      elasticTimerRef.current = setTimeout(tick, Math.round(duration));
    };

    tick();
  }, [state.currentSyllableIndex, state.bpm, applySandhiRules, setActiveSyllable, playMetronomeClick]);

  // Métronome en mode grille
  const startGridMetronome = useCallback(() => {
    const interval = 60000 / state.bpm;
    
    const tick = () => {
      // Jouer le clic ET surligner
      playMetronomeClick(true);
    };

    tick(); // Premier tick immédiat
    metronomeTimerRef.current = setInterval(tick, interval);
  }, [state.bpm, playMetronomeClick]);

  // Fonction TAP pour détecter le tempo
  const handleTap = useCallback(() => {
    const now = performance.now();
    tapTimesRef.current.push(now);
    
    // Garder seulement les 6 derniers taps
    if (tapTimesRef.current.length > 6) {
      tapTimesRef.current.shift();
    }

    if (tapTimesRef.current.length >= 2) {
      const intervals = [];
      for (let i = 1; i < tapTimesRef.current.length; i++) {
        const current = tapTimesRef.current[i];
        const previous = tapTimesRef.current[i - 1];
        if (current !== undefined && previous !== undefined) {
          intervals.push(current - previous);
        }
      }

      // Tri pour éliminer les valeurs aberrantes
      intervals.sort((a, b) => a - b);
      const middleIntervals = intervals.slice(1, intervals.length - 1);
      const avgInterval = (middleIntervals.length ? middleIntervals : intervals)
        .reduce((a, b) => a + b, 0) / (middleIntervals.length || intervals.length);

      const detectedBpm = Math.round(60000 / avgInterval);
      const clampedBpm = Math.max(40, Math.min(320, detectedBpm));
      
      setState(prev => ({ ...prev, bpm: clampedBpm }));
    }
  }, []);

  // Toggle Play/Pause
  const togglePlay = useCallback(async () => {
    const audioContext = getAudioContext();
    
    if (audioContext.state === 'suspended') {
      await audioContext.resume();
    }

    if (!state.isPlaying) {
      generateSequence();
      setState(prev => ({ ...prev, isPlaying: true }));
      
      if (state.timing === 'elastic') {
        startElasticTiming(state.sequence);
      } else {
        startGridMetronome();
      }
    } else {
      setState(prev => ({ ...prev, isPlaying: false, currentSyllableIndex: -1 }));
      setActiveSyllable(-1);
      
      if (metronomeTimerRef.current) {
        clearInterval(metronomeTimerRef.current);
        metronomeTimerRef.current = null;
      }
      
      if (elasticTimerRef.current) {
        clearTimeout(elasticTimerRef.current);
        elasticTimerRef.current = null;
      }
    }
  }, [state.isPlaying, state.timing, state.sequence, generateSequence, startElasticTiming, startGridMetronome, setActiveSyllable, getAudioContext]);

  // Copier le lien de partage
  const copyShareLink = useCallback(async () => {
    const params = new URLSearchParams({
      bpm: state.bpm.toString(),
      len: state.length.toString(),
      view: state.view,
      timing: state.timing,
      sandhi: state.applySandhi ? '1' : '0',
      tones: Object.keys(state.allowedTones)
        .filter(t => state.allowedTones[parseInt(t)])
        .join('')
    });

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      // Toast notification pourrait être ajoutée ici
    } catch (error) {
      console.error('Erreur lors de la copie:', error);
    }
  }, [state]);

  // Effets
  useEffect(() => {
    generateSequence();
  }, [generateSequence]);

  useEffect(() => {
    renderSequence(state.sequence);
  }, [state.sequence, renderSequence]);

  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = state.metroVolume;
    }
  }, [state.metroVolume]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (metronomeTimerRef.current) {
        clearInterval(metronomeTimerRef.current);
      }
      if (elasticTimerRef.current) {
        clearTimeout(elasticTimerRef.current);
      }
    };
  }, []);

  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* CSS Global pour éviter les problèmes styled-jsx */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .mandarin-syllable {
            display: inline-block;
            padding: 6px 8px;
            margin: 2px -1px 2px 0;
            font-family: 'Noto Sans SC', system-ui, sans-serif;
            font-size: 1.5rem;
            line-height: 1.4;
            cursor: pointer;
            transition: all 0.2s ease;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid rgba(0, 0, 0, 0.15);
            position: relative;
          }
          
          /* Espacement large SEULEMENT après la fin d'un mot */
          .mandarin-syllable.word-end {
            margin-right: 20px;
          }
          
          .mandarin-syllable.active {
            background: #1A73E8 !important;
            color: white !important;
            transform: scale(1.15);
            box-shadow: 0 4px 12px rgba(26, 115, 232, 0.4);
            z-index: 10;
          }
          
          .mandarin-syllable.tone-1 { color: #2ECC71; }
          .mandarin-syllable.tone-2 { color: #3498DB; }
          .mandarin-syllable.tone-3 { color: #9B59B6; }
          .mandarin-syllable.tone-4 { color: #E74C3C; }
          .mandarin-syllable.tone-0 { color: #95A5A6; }
          
          .mandarin-reader-zone {
            font-size: 1.5rem;
            line-height: 2.2;
            text-align: center;
            padding: 2rem;
            background: #f8f9fa;
            border-radius: 12px;
            min-height: 200px;
            border: 1px solid #e9ecef;
            margin: 1rem 0;
          }
          
          .mandarin-beat-active {
            background: #dc3545 !important;
            transform: scale(1.3);
            opacity: 1 !important;
          }
        `
      }} />
      
      {/* Ornements de fond */}
      <div className="fixed inset-0 bg-ornaments opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">中</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Mandarin Trainer
            </h1>
          </div>
          
          <div 
            ref={beatIndicatorRef}
            className="w-4 h-4 bg-gray-400 rounded-full opacity-60 transition-all duration-100"
            title="Métronome"
          />
        </header>

        {/* Barre d'outils */}
        <section className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {/* Contrôles principaux */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Contrôles</label>
              <div className="flex space-x-2">
                <button
                  onClick={togglePlay}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    state.isPlaying 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {state.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{state.isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                
                <button
                  onClick={handleTap}
                  className="px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
                >
                  <Target className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* BPM */}
            <div className="space-y-3">
              <label htmlFor="bpm-input" className="block text-sm font-medium text-gray-700">
                BPM
              </label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setState(prev => ({ ...prev, bpm: clamp(prev.bpm - 5, 40, 320) }))}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium"
                >
                  -
                </button>
                <input
                  id="bpm-input"
                  type="number"
                  min="40"
                  max="320"
                  value={state.bpm}
                  onChange={(e) => setState(prev => ({ ...prev, bpm: clamp(parseInt(e.target.value) || 120, 40, 320) }))}
                  className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                />
                <button
                  onClick={() => setState(prev => ({ ...prev, bpm: clamp(prev.bpm + 5, 40, 320) }))}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium"
                >
                  +
                </button>
              </div>
            </div>

            {/* Longueur */}
            <div className="space-y-3">
              <label htmlFor="length-input" className="block text-sm font-medium text-gray-700">
                Longueur
              </label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setState(prev => ({ ...prev, length: clamp(prev.length - 5, 4, 200) }))}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium"
                >
                  -
                </button>
                <input
                  id="length-input"
                  type="number"
                  min="4"
                  max="200"
                  value={state.length}
                  onChange={(e) => setState(prev => ({ ...prev, length: clamp(parseInt(e.target.value) || 32, 4, 200) }))}
                  className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
                />
                <button
                  onClick={() => setState(prev => ({ ...prev, length: clamp(prev.length + 5, 4, 200) }))}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium"
                >
                  +
                </button>
              </div>
            </div>

            {/* Mode d'affichage */}
            <div className="space-y-3">
              <label htmlFor="view-select" className="block text-sm font-medium text-gray-700">
                Affichage
              </label>
              <select
                id="view-select"
                value={state.view}
                onChange={(e) => setState(prev => ({ ...prev, view: e.target.value as ViewMode }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="N1">N1: Pinyin + Aide FR</option>
                <option value="N2">N2: Pinyin Seul</option>
                <option value="N3">N3: Caractères + Pinyin</option>
                <option value="N4">N4: Caractères Seuls</option>
              </select>
            </div>

            {/* Timing */}
            <div className="space-y-3">
              <label htmlFor="timing-select" className="block text-sm font-medium text-gray-700">
                Timing
              </label>
              <select
                id="timing-select"
                value={state.timing}
                onChange={(e) => setState(prev => ({ ...prev, timing: e.target.value as TimingMode }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="grid">Grille (régulier)</option>
                <option value="elastic">Élastique (naturel)</option>
              </select>
            </div>

            {/* Volume */}
            <div className="space-y-3">
              <label htmlFor="volume-slider" className="block text-sm font-medium text-gray-700 flex items-center space-x-2">
                <Volume2 className="h-4 w-4" />
                <span>Volume</span>
              </label>
              <input
                id="volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={state.metroVolume}
                onChange={(e) => setState(prev => ({ ...prev, metroVolume: parseFloat(e.target.value) }))}
                className="w-full"
              />
            </div>
          </div>

          {/* Filtres de tons */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Tons Inclus</label>
              
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 0].map((tone) => (
                  <label
                    key={tone}
                    className={`flex items-center space-x-2 px-3 py-1 rounded-full border-2 cursor-pointer transition-colors ${
                      state.allowedTones[tone]
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={state.allowedTones[tone]}
                      onChange={(e) => setState(prev => ({
                        ...prev,
                        allowedTones: { ...prev.allowedTones, [tone]: e.target.checked }
                      }))}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">
                      {tone} {tone === 1 ? '—' : tone === 2 ? '/' : tone === 3 ? 'V' : tone === 4 ? '\\' : '.'}
                    </span>
                  </label>
                ))}
              </div>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={state.applySandhi}
                  onChange={(e) => setState(prev => ({ ...prev, applySandhi: e.target.checked }))}
                  className="rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">Sandhi T3</span>
              </label>

              <button
                onClick={copyShareLink}
                className="flex items-center space-x-2 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
              >
                <Copy className="h-4 w-4" />
                <span>Copier le lien</span>
              </button>
            </div>
          </div>
        </section>

        {/* Légende des tons */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Légende des tons</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { tone: 1, symbol: '—', name: 'Premier ton (plat)', color: '#2ECC71' },
              { tone: 2, symbol: '/', name: 'Deuxième ton (montant)', color: '#3498DB' },
              { tone: 3, symbol: 'V', name: 'Troisième ton (desc-mont)', color: '#9B59B6' },
              { tone: 4, symbol: '\\', name: 'Quatrième ton (descendant)', color: '#E74C3C' },
              { tone: 0, symbol: '•', name: 'Ton neutre', color: '#95A5A6' }
            ].map(({ tone, symbol, name, color }) => (
              <div key={tone} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <div>
                  <div className="font-medium text-gray-800">{tone} {symbol}</div>
                  <div className="text-xs text-gray-600">{name}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Zone de lecture */}
        <section>
          <div
            ref={readerRef}
            className="mandarin-reader-zone"
            aria-live="polite"
          >
            {state.sequence.length === 0 && (
              <div className="flex items-center justify-center h-48 text-gray-500">
                <div className="text-center">
                  <div className="text-4xl mb-4">🎯</div>
                  <p>Sélectionne au moins un ton et clique sur Play</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

    </div>
  );
}