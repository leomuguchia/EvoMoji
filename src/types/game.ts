// src/types/game.ts - Complete updated version

// Core Game Types
export interface Emoji {
  id: string;
  symbol: string;
  name: string;
  category: string;
  isBase: boolean;
  isUnlockable: boolean;
}

export interface Combination {
  id: string;
  ingredients: string[];
  result: string;
  description?: string;
  category: string;
  complexity: number; // 1-5, where 1 is simplest, 5 is most complex
}

export interface Level {
  id: string;
  packId: string;
  order: number;
  targetEmojiId: string;
  availableEmojiIds: string[];
  maxHints: number;
  requiredSteps: number;
  baseScore: number;
  isLocked: boolean;
  dependencies?: string[];
  tutorialText?: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert' | 'master';
  maxIngredients: number; // NEW: Maximum number of ingredients needed (2-5)
}

export interface Pack {
  id: string;
  name: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  levels: string[];
  unlockCost?: number;
  themeColor: string; // NEW: For pack theming
  unlockRequirement?: string; // NEW: Text description of unlock requirement
}

// Game State Types
export interface GameState {
  currentLevelId: string | null;
  selectedEmojiIds: string[];
  discoveredCombinations: string[];
  inventory: string[];
  attempts: number;
  usedHints: number;
  isComplete: boolean;
  isCombining: boolean;
  maxIngredientsReached: boolean; // NEW: Track if max ingredients reached
}

export interface PlayerProgress {
  completedLevels: {
    [levelId: string]: {
      stars: number;
      bestScore: number;
      attempts: number;
      completedAt: number;
      complexityBonus?: number; // NEW: Track if complex level bonus earned
    }
  };
  totalStars: number;
  unlockedPacks: string[];
  lastPlayedLevel: string | null;
  totalComplexCombinations: number; // NEW: Track complex combinations made
  highestComplexity: number; // NEW: Highest complexity level completed (1-5)
}

export interface GameSettings {
  sound: boolean;
  music: boolean;
  vibration: boolean;
  notifications: boolean;
  showComplexityHints: boolean; // NEW: Show hints for complex levels
  autoClearSelection: boolean; // NEW: Auto-clear after combination
}

// Result Types
export interface CombinationResult {
  success: boolean;
  reason?: 'need_more_emojis' | 'invalid_combination' | 'already_combining' | 'unknown_result' | 'too_many_ingredients';
  combination?: Combination;
  resultEmoji?: Emoji;
  isTargetReached?: boolean;
  score?: number;
  stars?: number;
  newDiscovery?: boolean;
  complexityBonus?: number; // NEW: Bonus points for complex combinations
}

export interface HintResult {
  type: 'ingredient' | 'combination' | 'complexity' | 'none';
  data?: {
    emojiId?: string;
    emoji?: Emoji;
    count?: number;
    min?: number; // NEW: Minimum ingredients needed
    max?: number; // NEW: Maximum ingredients needed
  };
}

// Game Engine Interface
export interface IGameEngine {
  selectEmoji: (emojiId: string) => boolean;
  deselectEmoji: (emojiId: string) => void;
  clearSelection: () => void;
  attemptCombination: () => CombinationResult;
  useHint: () => Promise<HintResult>;
  loadLevel: (levelId: string) => boolean;
  getCurrentLevel: () => Level | null;
  getAvailableEmojis: () => Emoji[];
  unlockPack: (packId: string) => boolean;
  getLevelsByPack: (packId: string) => Level[];
  getAllPacks: () => Pack[];
  updateSettings: (settings: Partial<GameSettings>) => void;
  getSettings: () => GameSettings;
  getGameState: () => GameState;
  getPlayerProgress: () => PlayerProgress;
  saveProgress: () => Promise<void>;
  resetLevel: () => void;
  getCurrentGameState?: () => any;
  canSelectEmoji: (emojiId: string) => boolean; // NEW: Check if emoji can be selected
  getMaxIngredientsForCurrentLevel: () => number; // NEW: Get max ingredients for current level
}

// Context Type - Update with all methods
export interface GameContextValue {
  engine: IGameEngine;
  currentLevel: Level | null;
  playerProgress: PlayerProgress;
  gameState: GameState;
  selectEmoji: (emojiId: string) => boolean;
  deselectEmoji: (emojiId: string) => void;
  attemptCombine: () => Promise<CombinationResult>;
  useHint: () => Promise<HintResult>;
  resetLevel: () => void;
  loadLevel: (levelId: string) => boolean;
  completeLevel: (stars: number, score: number) => void;
  getAvailableEmojis: () => Emoji[];
  clearSelection: () => void;
  unlockPack: (packId: string) => boolean;
  getLevelsByPack: (packId: string) => Level[];
  getAllPacks: () => Pack[];
  updateSettings: (settings: Partial<GameSettings>) => void;
  getSettings: () => GameSettings;
  getCurrentGameState?: () => any;
  isLoading: boolean;
  canSelectEmoji: (emojiId: string) => boolean; // NEW
  getMaxIngredientsForCurrentLevel: () => number; // NEW
}

// Event Types
export interface LevelCompleteEvent {
  levelId: string;
  stars: number;
  score: number;
  attempts: number;
  newCombinationsDiscovered: number;
  timeSpent: number;
  complexityLevel: number; // NEW: Max ingredients used in level
  maxIngredientsUsed?: number; // NEW: Maximum ingredients used in successful combinations
}

export interface GameEvent {
  type: 'level_start' | 'level_complete' | 'combination' | 'hint_used' | 'error' | 'complex_combination';
  data: any;
  timestamp: number;
}

// Level Complete Modal Data Type
export interface LevelCompleteData {
  levelId: string;
  levelName: string;
  score: number;
  stars: number; // 1-3
  attempts: number;
  hintsUsed: number;
  newCombinations: number;
  complexity?: string; // NEW: Complexity level
  complexityBonus?: number; // NEW: Bonus points for complexity
  maxIngredientsUsed?: number; // NEW: Maximum ingredients used
}

// NEW: Complexity rating type
export interface ComplexityRating {
  level: number; // 1-5
  label: string; // 'Simple' | 'Normal' | 'Complex' | 'Expert' | 'Master'
  color: string; // Color code
  minIngredients: number;
  maxIngredients: number;
}

// NEW: Difficulty settings for scoring
export interface DifficultySettings {
  easy: {
    maxAttemptsFor3Stars: number;
    baseScoreMultiplier: number;
  };
  medium: {
    maxAttemptsFor3Stars: number;
    baseScoreMultiplier: number;
  };
  hard: {
    maxAttemptsFor3Stars: number;
    baseScoreMultiplier: number;
  };
  expert: {
    maxAttemptsFor3Stars: number;
    baseScoreMultiplier: number;
  };
  master: {
    maxAttemptsFor3Stars: number;
    baseScoreMultiplier: number;
  };
}

// NEW: Combination validation result
export interface CombinationValidation {
  isValid: boolean;
  error?: string;
  maxIngredients?: number;
  currentCount?: number;
}

// NEW: Game session statistics
export interface SessionStats {
  totalCombinations: number;
  complexCombinations: number; // 4+ ingredients
  averageIngredients: number;
  successRate: number;
  favoriteEmoji?: string;
  timePlayed: number; // in seconds
}