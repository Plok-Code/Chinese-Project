'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, Volume2, Copy, Target } from 'lucide-react';

type FenetreHSK = Window & { HSK_WORDS?: HSKWord[] };
type FenetreAudio = Window & { webkitAudioContext?: typeof AudioContext };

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
  wTone: { 1: 1.0, 2: 1.1, 3: 1.4, 4: 0.86, 0: 0.55 } as {
    [key: number]: number;
  },
  wBoundary: { wordEnd: 0.05, phraseEnd: 0.2 },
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
    metroVolume: 0.95,
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const metronomeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const elasticTimerRef = useRef<NodeJS.Timeout | null>(null);
  const beatIndicatorRef = useRef<HTMLDivElement>(null);
  const readerRef = useRef<HTMLDivElement>(null);
  const tapTimesRef = useRef<number[]>([]);

  // Réglages reçus par un lien partagé (bouton « Copier le lien »)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (!q.toString()) return;
    setState((prev) => {
      const n = { ...prev };
      const bpm = Number(q.get('bpm'));
      if (bpm >= 40 && bpm <= 320) n.bpm = bpm;
      const len = Number(q.get('len'));
      if (len >= 4 && len <= 200) n.length = len;
      const vue = q.get('view');
      if (vue === 'N2' || vue === 'N3' || vue === 'N4') n.view = vue;
      const rythme = q.get('timing');
      if (rythme === 'grid' || rythme === 'elastic') n.timing = rythme;
      if (q.has('sandhi')) n.applySandhi = q.get('sandhi') === '1';
      const tons = q.get('tones');
      if (tons && /^[0-4]+$/.test(tons)) {
        n.allowedTones = { 0: false, 1: false, 2: false, 3: false, 4: false };
        for (const t of tons) n.allowedTones[Number(t)] = true;
      }
      return n;
    });
  }, []);

  // Données HSK (chargées depuis le script)
  const [hskWords, setHskWords] = useState<HSKWord[]>([]);
  const [lienCopie, setLienCopie] = useState(false);

  // Chargement des données HSK
  useEffect(() => {
    const loadHSKData = () => {
      const words = (window as FenetreHSK).HSK_WORDS;
      if (words) {
        setHskWords(words);
      } else {
        // Fallback data avec plus de mots multi-syllabes
        setHskWords([
          { simplified: '你好', pinyin_marks: 'nǐ hǎo', tones_pattern: '3-3' },
          {
            simplified: '中国',
            pinyin_marks: 'zhōng guó',
            tones_pattern: '1-2',
          },
          { simplified: '老师', pinyin_marks: 'lǎo shī', tones_pattern: '3-1' },
          { simplified: '妈妈', pinyin_marks: 'mā ma', tones_pattern: '1-0' },
          { simplified: '谢谢', pinyin_marks: 'xiè xie', tones_pattern: '4-0' },
          {
            simplified: '北京大学',
            pinyin_marks: 'běi jīng dà xué',
            tones_pattern: '3-1-4-2',
          },
          {
            simplified: '电脑',
            pinyin_marks: 'diàn nǎo',
            tones_pattern: '4-3',
          },
          { simplified: '手机', pinyin_marks: 'shǒu jī', tones_pattern: '3-1' },
        ]);
      }
    };

    // Essai de chargement immédiat, puis dès que le fichier des mots est arrivé
    loadHSKData();
    window.addEventListener('hsk-pret', loadHSKData);

    // Si pas encore disponible, essayer après plusieurs délais
    const timer1 = setTimeout(loadHSKData, 100);
    const timer2 = setTimeout(loadHSKData, 500);
    const timer3 = setTimeout(loadHSKData, 1000);

    return () => {
      window.removeEventListener('hsk-pret', loadHSKData);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  // Audio Context Setup
  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContext =
        window.AudioContext || (window as FenetreAudio).webkitAudioContext;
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
  }, [getAudioContext, state.metroVolume]);

  // Mettre en surbrillance la syllabe active
  const setActiveSyllable = useCallback((index: number) => {
    if (!readerRef.current) return;

    const previousActive = readerRef.current.querySelector(
      '.mandarin-syllable.active'
    );
    if (previousActive) {
      previousActive.classList.remove('active');
    }

    if (index >= 0) {
      const currentSyllable = readerRef.current.querySelector(
        `[data-idx="${index}"]`
      );
      if (currentSyllable) {
        currentSyllable.classList.add('active');
      }
    }
  }, []);

  // Métronome avec callback pour surlignage
  const playMetronomeClick = useCallback(
    (shouldHighlight = false) => {
      const audioContext = getAudioContext();
      const gainNode = getGainNode();

      const oscillator = audioContext.createOscillator();
      const clickGain = audioContext.createGain();

      oscillator.frequency.value = 1000;
      oscillator.type = 'sine';

      clickGain.gain.setValueAtTime(1, audioContext.currentTime);
      clickGain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.05
      );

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
        setState((prev) => {
          const newIndex =
            (prev.currentSyllableIndex + 1) % state.sequence.length;
          setActiveSyllable(newIndex);
          return { ...prev, currentSyllableIndex: newIndex };
        });
      }
    },
    [getAudioContext, getGainNode, setActiveSyllable, state.sequence.length]
  );

  // Conversion des mots HSK en syllabes
  const wordToSyllables = useCallback((word: HSKWord): Syllable[] => {
    const marks = word.pinyin_marks.trim().split(/\s+/);
    const tones = word.tones_pattern.split('-').map((n) => parseInt(n, 10));
    const chars = [...word.simplified];

    const syllables: Syllable[] = [];

    for (let i = 0; i < tones.length; i++) {
      syllables.push({
        char: chars[i] || '',
        pinyin: marks[i] || '',
        tone: Number.isFinite(tones[i]) ? (tones[i] ?? 0) : 0,
        boundary: i === tones.length - 1 ? 'word-end' : 'none',
      });
    }

    return syllables;
  }, []);

  // Application du sandhi
  const applySandhiRules = useCallback(
    (sequence: Syllable[]): Syllable[] => {
      if (!state.applySandhi) return sequence;

      const result = sequence.map((s) => ({ ...s }));

      // Règle du sandhi pour les tons 3 consécutifs
      for (let i = 0; i < result.length - 1; i++) {
        if (result[i]?.tone === 3 && result[i + 1]?.tone === 3) {
          result[i]!.tone = 2;
        }
      }

      return result;
    },
    [state.applySandhi]
  );

  // Génération de la séquence
  const generateSequence = useCallback(() => {
    const activeTones = new Set(
      Object.keys(state.allowedTones)
        .filter((t) => state.allowedTones[parseInt(t)])
        .map(Number)
    );

    if (activeTones.size === 0) {
      setState((prev) => ({ ...prev, sequence: [] }));
      return;
    }

    // Utiliser TOUS les mots HSK, le filtrage se fera au niveau des syllabes
    const validWords = hskWords.length > 0 ? hskWords : [];

    if (validWords.length === 0) {
      setState((prev) => ({ ...prev, sequence: [] }));
      return;
    }

    const sequence: Syllable[] = [];
    let attempts = 0;
    const maxAttempts = state.length * 10; // Éviter les boucles infinies

    // Priorité aux mots multi-syllabes pour plus de variété
    const multiSyllabeWords = validWords.filter((w) =>
      w.tones_pattern.includes('-')
    );
    const singleSyllabeWords = validWords.filter(
      (w) => !w.tones_pattern.includes('-')
    );

    while (sequence.length < state.length && attempts < maxAttempts) {
      attempts++;

      // 70% de chance de choisir un mot multi-syllabe si disponible
      const useMultiSyllable =
        multiSyllabeWords.length > 0 && Math.random() < 0.7;
      const wordList = useMultiSyllable
        ? multiSyllabeWords
        : singleSyllabeWords.length > 0
          ? singleSyllabeWords
          : validWords;

      const randomWord = wordList[Math.floor(Math.random() * wordList.length)];
      if (randomWord) {
        const syllables = wordToSyllables(randomWord);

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
      while (sequence.length < state.length) {
        const randomWord =
          validWords[Math.floor(Math.random() * validWords.length)];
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
    setState((prev) => ({
      ...prev,
      sequence: finalSequence,
      currentSyllableIndex: -1,
    }));
  }, [hskWords, state.allowedTones, state.length, wordToSyllables]);

  // Rendu de la séquence
  const renderSequence = useCallback(
    (sequence: Syllable[]) => {
      if (!readerRef.current || sequence.length === 0) return;

      const renderedSequence = applySandhiRules(sequence);

      const html = renderedSequence
        .map((syllable, index) => {
          let content = '';
          let className = `mandarin-syllable tone-${syllable.tone}`;

          // Ajouter classe pour espacement différentiel
          if (syllable.boundary === 'word-end') {
            className += ' word-end';
          }

          switch (state.view) {
            case 'N1':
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
        })
        .join('');

      readerRef.current.innerHTML = html;
    },
    [state.view, applySandhiRules]
  );

  // Timing élastique
  const startElasticTiming = useCallback(
    (sequence: Syllable[]) => {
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
        setState((prev) => ({ ...prev, currentSyllableIndex: currentIndex }));

        const syllable = renderedSequence[currentIndex];
        if (!syllable) return;

        const baseTime = 60000 / state.bpm;
        const toneWeight = TIMING_PROFILE.wTone[syllable.tone] ?? 1.0;
        const boundaryWeight =
          syllable.boundary === 'word-end'
            ? TIMING_PROFILE.wBoundary.wordEnd
            : 0;

        let duration = baseTime * toneWeight * (1 + boundaryWeight);
        if (syllable.tone === 0) {
          duration = Math.max(duration, 100);
        }

        elasticTimerRef.current = setTimeout(tick, Math.round(duration));
      };

      tick();
    },
    [
      state.currentSyllableIndex,
      state.bpm,
      applySandhiRules,
      setActiveSyllable,
      playMetronomeClick,
    ]
  );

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
      const avgInterval =
        (middleIntervals.length ? middleIntervals : intervals).reduce(
          (a, b) => a + b,
          0
        ) / (middleIntervals.length || intervals.length);

      const detectedBpm = Math.round(60000 / avgInterval);
      const clampedBpm = Math.max(40, Math.min(320, detectedBpm));

      setState((prev) => ({ ...prev, bpm: clampedBpm }));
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
      setState((prev) => ({ ...prev, isPlaying: true }));

      if (state.timing === 'elastic') {
        startElasticTiming(state.sequence);
      } else {
        startGridMetronome();
      }
    } else {
      setState((prev) => ({
        ...prev,
        isPlaying: false,
        currentSyllableIndex: -1,
      }));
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
  }, [
    state.isPlaying,
    state.timing,
    state.sequence,
    generateSequence,
    startElasticTiming,
    startGridMetronome,
    setActiveSyllable,
    getAudioContext,
  ]);

  // Copier le lien de partage
  const copyShareLink = useCallback(async () => {
    const params = new URLSearchParams({
      bpm: state.bpm.toString(),
      len: state.length.toString(),
      view: state.view,
      timing: state.timing,
      sandhi: state.applySandhi ? '1' : '0',
      tones: Object.keys(state.allowedTones)
        .filter((t) => state.allowedTones[parseInt(t)])
        .join(''),
    });

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setLienCopie(true);
      setTimeout(() => setLienCopie(false), 2000);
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
  }, [getAudioContext, state.metroVolume]);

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

  const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(max, value));

  return (
    <div>
      {/* CSS Global pour éviter les problèmes styled-jsx */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .mandarin-syllable {
            display: inline-block;
            padding: 6px 8px;
            margin: 2px -1px 2px 0;
            font-family: var(--zh);
            font-size: 1.5rem;
            line-height: 1.4;
            cursor: pointer;
            transition: all 0.2s ease;
            background: var(--surface);
            border: 1px solid var(--trait);
            position: relative;
          }
          
          /* Espacement large SEULEMENT après la fin d'un mot */
          .mandarin-syllable.word-end {
            margin-right: 20px;
          }
          
          .mandarin-syllable.active {
            background: var(--laque) !important;
            color: var(--sur-laque) !important;
            transform: scale(1.15);
            box-shadow: 0 4px 12px color-mix(in srgb, var(--laque) 40%, transparent);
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
            background: var(--papier-2);
            border-radius: 12px;
            min-height: 200px;
            border: 1px solid var(--trait);
            margin: 1rem 0;
          }
          
          .mandarin-beat-active {
            background: var(--laque) !important;
            transform: scale(1.3);
            opacity: 1 !important;
          }
        `,
        }}
      />

      <div className="py-2">
        {/* Métronome */}
        <div className="flex items-center justify-end gap-2 mb-3 text-sm text-encre-2">
          <span>Métronome</span>
          <div
            ref={beatIndicatorRef}
            className="w-4 h-4 bg-neutre rounded-full opacity-60 transition-all duration-100"
            aria-hidden="true"
          />
        </div>

        {/* Barre d'outils */}
        <section className="bg-surface rounded-xl shadow-lg border border-trait p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {/* Contrôles principaux */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-encre-2">
                Contrôles
              </label>
              <div className="flex space-x-2">
                <button
                  onClick={togglePlay}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    state.isPlaying
                      ? 'bg-laque-fonce hover:bg-laque text-sur-laque'
                      : 'bg-laque hover:bg-laque-fonce text-sur-laque'
                  }`}
                >
                  {state.isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span>{state.isPlaying ? 'Pause' : 'Lancer'}</span>
                </button>

                <button
                  onClick={handleTap}
                  aria-label="Donner le tempo en tapant"
                  title="Tapez plusieurs fois au rythme voulu : le tempo suit."
                  className="px-3 py-2 bg-neutre hover:bg-neutre-fonce text-sur-laque rounded-lg font-medium transition-colors"
                >
                  <Target className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* BPM */}
            <div className="space-y-3">
              <label
                htmlFor="bpm-input"
                className="block text-sm font-medium text-encre-2"
              >
                Tempo (battements par minute)
              </label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      bpm: clamp(prev.bpm - 5, 40, 320),
                    }))
                  }
                  className="w-8 h-8 bg-trait hover:bg-trait rounded text-sm font-medium"
                >
                  -
                </button>
                <input
                  id="bpm-input"
                  type="number"
                  min="40"
                  max="320"
                  value={state.bpm}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      bpm: clamp(parseInt(e.target.value) || 120, 40, 320),
                    }))
                  }
                  className="w-16 px-2 py-1 text-center border border-trait rounded focus:border-laque focus:outline-none"
                />
                <button
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      bpm: clamp(prev.bpm + 5, 40, 320),
                    }))
                  }
                  className="w-8 h-8 bg-trait hover:bg-trait rounded text-sm font-medium"
                >
                  +
                </button>
              </div>
            </div>

            {/* Longueur */}
            <div className="space-y-3">
              <label
                htmlFor="length-input"
                className="block text-sm font-medium text-encre-2"
              >
                Nombre de syllabes
              </label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      length: clamp(prev.length - 5, 4, 200),
                    }))
                  }
                  className="w-8 h-8 bg-trait hover:bg-trait rounded text-sm font-medium"
                >
                  -
                </button>
                <input
                  id="length-input"
                  type="number"
                  min="4"
                  max="200"
                  value={state.length}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      length: clamp(parseInt(e.target.value) || 32, 4, 200),
                    }))
                  }
                  className="w-16 px-2 py-1 text-center border border-trait rounded focus:border-laque focus:outline-none"
                />
                <button
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      length: clamp(prev.length + 5, 4, 200),
                    }))
                  }
                  className="w-8 h-8 bg-trait hover:bg-trait rounded text-sm font-medium"
                >
                  +
                </button>
              </div>
            </div>

            {/* Mode d'affichage */}
            <div className="space-y-3">
              <label
                htmlFor="view-select"
                className="block text-sm font-medium text-encre-2"
              >
                Affichage
              </label>
              <select
                id="view-select"
                value={state.view}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    view: e.target.value as ViewMode,
                  }))
                }
                className="w-full px-3 py-2 border border-trait rounded-lg focus:border-laque focus:outline-none"
              >
                <option value="N2">Pinyin seul</option>
                <option value="N3">Caractères et pinyin</option>
                <option value="N4">Caractères seuls</option>
              </select>
            </div>

            {/* Timing */}
            <div className="space-y-3">
              <label
                htmlFor="timing-select"
                className="block text-sm font-medium text-encre-2"
              >
                Rythme
              </label>
              <select
                id="timing-select"
                value={state.timing}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    timing: e.target.value as TimingMode,
                  }))
                }
                className="w-full px-3 py-2 border border-trait rounded-lg focus:border-laque focus:outline-none"
              >
                <option value="grid">Régulier</option>
                <option value="elastic">Naturel</option>
              </select>
            </div>

            {/* Volume */}
            <div className="space-y-3">
              <label
                htmlFor="volume-slider"
                className="block text-sm font-medium text-encre-2 flex items-center space-x-2"
              >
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
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    metroVolume: parseFloat(e.target.value),
                  }))
                }
                className="w-full"
              />
            </div>
          </div>

          {/* Filtres de tons */}
          <div className="mt-6 pt-6 border-t border-trait">
            <div className="flex flex-wrap items-center gap-4">
              <label className="text-sm font-medium text-encre-2">
                Tons travaillés
              </label>

              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 0].map((tone) => (
                  <label
                    key={tone}
                    className={`flex items-center space-x-2 px-3 py-1 rounded-full border-2 cursor-pointer transition-colors ${
                      state.allowedTones[tone]
                        ? 'border-laque bg-papier-2 text-lien'
                        : 'border-trait bg-surface text-encre-2 hover:border-trait'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={state.allowedTones[tone]}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          allowedTones: {
                            ...prev.allowedTones,
                            [tone]: e.target.checked,
                          },
                        }))
                      }
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">
                      {tone}{' '}
                      {tone === 1
                        ? '—'
                        : tone === 2
                          ? '/'
                          : tone === 3
                            ? 'V'
                            : tone === 4
                              ? '\\'
                              : '.'}
                    </span>
                  </label>
                ))}
              </div>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={state.applySandhi}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      applySandhi: e.target.checked,
                    }))
                  }
                  className="rounded border-trait"
                />
                <span
                  className="text-sm text-encre-2"
                  title="En chinois parlé, quand deux 3e tons se suivent, le premier se prononce comme un 2e : nǐ hǎo se dit ní hǎo."
                >
                  Deux 3e tons de suite : le premier devient 2e
                </span>
              </label>

              <button
                onClick={copyShareLink}
                className="flex items-center space-x-2 px-3 py-1 bg-papier-2 hover:bg-trait rounded-lg text-sm text-encre-2 transition-colors"
              >
                <Copy className="h-4 w-4" />
                <span>{lienCopie ? 'Lien copié' : 'Copier le lien'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Légende des tons */}
        <section className="bg-surface rounded-xl shadow-sm border border-trait p-6 mb-8">
          <h3 className="text-lg font-semibold text-encre mb-4">
            Légende des tons
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              {
                tone: 1,
                symbol: '—',
                name: 'Premier ton (plat)',
                color: '#2ECC71',
              },
              {
                tone: 2,
                symbol: '/',
                name: 'Deuxième ton (montant)',
                color: '#3498DB',
              },
              {
                tone: 3,
                symbol: 'V',
                name: 'Troisième ton (desc-mont)',
                color: '#9B59B6',
              },
              {
                tone: 4,
                symbol: '\\',
                name: 'Quatrième ton (descendant)',
                color: '#E74C3C',
              },
              { tone: 0, symbol: '•', name: 'Ton neutre', color: '#95A5A6' },
            ].map(({ tone, symbol, name, color }) => (
              <div
                key={tone}
                className="flex items-center space-x-3 p-3 bg-papier-2 rounded-lg"
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <div>
                  <div className="font-medium text-encre">
                    {tone} {symbol}
                  </div>
                  <div className="text-xs text-encre-2">{name}</div>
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
              <div className="flex items-center justify-center h-48 text-encre-2">
                <div className="text-center">
                  <p>Choisissez au moins un ton, puis appuyez sur Lancer.</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
