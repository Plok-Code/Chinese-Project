export interface VocabularyEntry {
  id: number;
  simplified: string;
  traditional: string;
  pinyin: string;
  english: string;
  french: string;
  hsk_level: number;
  frequency_rank: number;
  stroke_count: number;
  difficulty_score: number;
  categories: string[];
  examples?: {
    sentence: string;
    translation: string;
  }[];
}

export interface PinyinInitial {
  fr: string;
  note?: string;
}

export interface PinyinFinal {
  [key: string]: string;
}

export interface PinyinRules {
  initials: Record<string, PinyinInitial>;
  finals: Record<string, string>;
  special_combinations?: Record<string, string>;
}

export declare const vocabulary: VocabularyEntry[];
export declare const pinyinRules: PinyinRules;