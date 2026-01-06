// src/engine/GameEngine.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  Emoji, 
  Combination, 
  Level, 
  Pack, 
  GameState, 
  PlayerProgress,
  CombinationResult,
  GameSettings,
  HintResult,
  ComplexityRating,
  DifficultySettings,
  CombinationValidation,
  SessionStats
} from '../types/game';
import { EMOJIS, COMBINATIONS, LEVELS, PACKS } from '../data/GameData';

// New utility functions and constants
const COMPLEXITY_RATINGS: ComplexityRating[] = [
  {
    level: 1,
    label: 'Simple',
    color: '#4CAF50',
    minIngredients: 2,
    maxIngredients: 2
  },
  {
    level: 2,
    label: 'Normal',
    color: '#2196F3',
    minIngredients: 2,
    maxIngredients: 3
  },
  {
    level: 3,
    label: 'Complex',
    color: '#FF9800',
    minIngredients: 3,
    maxIngredients: 4
  },
  {
    level: 4,
    label: 'Expert',
    color: '#F44336',
    minIngredients: 4,
    maxIngredients: 5
  },
  {
    level: 5,
    label: 'Master',
    color: '#9C27B0',
    minIngredients: 5,
    maxIngredients: 5
  }
];

const DIFFICULTY_SETTINGS: DifficultySettings = {
  easy: {
    maxAttemptsFor3Stars: 5,
    baseScoreMultiplier: 1.0
  },
  medium: {
    maxAttemptsFor3Stars: 8,
    baseScoreMultiplier: 1.2
  },
  hard: {
    maxAttemptsFor3Stars: 12,
    baseScoreMultiplier: 1.5
  },
  expert: {
    maxAttemptsFor3Stars: 15,
    baseScoreMultiplier: 1.8
  },
  master: {
    maxAttemptsFor3Stars: 20,
    baseScoreMultiplier: 2.0
  }
};

export class GameEngine {
  private emojis: Map<string, Emoji>;
  private combinations: Map<string, Combination>;
  private levels: Map<string, Level>;
  private packs: Map<string, Pack>;
  
  private currentState: GameState;
  private playerProgress: PlayerProgress;
  private settings: GameSettings;
  private sessionStats: SessionStats;
  
  private readonly STORAGE_KEYS = {
    PLAYER_PROGRESS: '@EvoMoji/playerProgress',
    DISCOVERED_COMBOS: '@EvoMoji/discoveredCombinations',
    SETTINGS: '@EvoMoji/settings',
    INVENTORY: '@EvoMoji/inventory',
    SESSION_STATS: '@EvoMoji/sessionStats'
  };

  constructor() {
    this.emojis = new Map();
    this.combinations = new Map();
    this.levels = new Map();
    this.packs = new Map();
    
    this.initializeGameData();
    
    // Initialize default state
    this.currentState = {
      currentLevelId: null,
      selectedEmojiIds: [],
      discoveredCombinations: [],
      inventory: [],
      attempts: 0,
      usedHints: 0,
      isComplete: false,
      isCombining: false,
      maxIngredientsReached: false
    };
    
    this.playerProgress = {
      completedLevels: {},
      totalStars: 0,
      unlockedPacks: ['beginner'],
      lastPlayedLevel: null,
      totalComplexCombinations: 0,
      highestComplexity: 0
    };
    
    this.settings = {
      sound: true,
      music: true,
      vibration: true,
      notifications: false,
      showComplexityHints: true,
      autoClearSelection: false
    };
    
    this.sessionStats = {
      totalCombinations: 0,
      complexCombinations: 0,
      averageIngredients: 0,
      successRate: 0,
      favoriteEmoji: undefined,
      timePlayed: 0
    };
    
    // Load saved progress asynchronously
    this.loadProgress();
  }

  private initializeGameData(): void {
    // Load emojis
    Object.values(EMOJIS).forEach(emojiData => {
      const emoji: Emoji = {
        ...emojiData,
        isUnlockable: !emojiData.isBase
      };
      this.emojis.set(emoji.id, emoji);
    });

    // Load combinations
    COMBINATIONS.forEach(combo => {
      this.combinations.set(combo.id, { ...combo });
    });

    // Load levels
    LEVELS.forEach(levelData => {
      const level: Level = {
        ...levelData,
        isLocked: Boolean(levelData.isLocked)
      };
      this.levels.set(level.id, level);
    });

    // Load packs
    PACKS.forEach(packData => {
      const pack: Pack = {
        ...packData,
        isUnlocked: Boolean(packData.isUnlocked)
      };
      this.packs.set(pack.id, pack);
    });
  }

  // NEW: Get complexity rating for a level
  getComplexityRating(levelId: string): ComplexityRating {
    const level = this.levels.get(levelId);
    if (!level) return COMPLEXITY_RATINGS[1]; // Default to Normal
    
    const maxIngredients = level.maxIngredients || 3;
    
    for (const rating of COMPLEXITY_RATINGS) {
      if (maxIngredients >= rating.minIngredients && maxIngredients <= rating.maxIngredients) {
        return rating;
      }
    }
    
    return COMPLEXITY_RATINGS[1]; // Default to Normal
  }

  // NEW: Validate combination attempt
  validateCombinationAttempt(selectedEmojiIds: string[]): CombinationValidation {
    const currentLevel = this.currentState.currentLevelId 
      ? this.levels.get(this.currentState.currentLevelId)
      : null;
    
    if (!currentLevel) {
      return { isValid: false, error: 'No level loaded' };
    }
    
    const maxIngredients = currentLevel.maxIngredients || 3;
    
    if (selectedEmojiIds.length < 2) {
      return { 
        isValid: false, 
        error: 'Need at least 2 emojis to combine',
        maxIngredients,
        currentCount: selectedEmojiIds.length
      };
    }
    
    if (selectedEmojiIds.length > maxIngredients) {
      return { 
        isValid: false, 
        error: `Maximum ${maxIngredients} ingredients allowed`,
        maxIngredients,
        currentCount: selectedEmojiIds.length
      };
    }
    
    return { 
      isValid: true,
      maxIngredients,
      currentCount: selectedEmojiIds.length
    };
  }

  // UPDATED: Check if emoji can be selected with maxIngredients support
  private canSelectEmoji(emojiId: string): boolean {
    const currentLevel = this.currentState.currentLevelId 
      ? this.levels.get(this.currentState.currentLevelId)
      : null;
    
    if (!currentLevel) return false;
    
    if (!currentLevel.availableEmojiIds.includes(emojiId)) {
      return false;
    }
    
    const maxIngredients = currentLevel.maxIngredients || 3;
    
    if (this.currentState.selectedEmojiIds.length >= maxIngredients) {
      this.currentState.maxIngredientsReached = true;
      return false;
    }
    
    if (this.currentState.selectedEmojiIds.includes(emojiId)) {
      return false;
    }
    
    this.currentState.maxIngredientsReached = false;
    return true;
  }

  // UPDATED: Select emoji with maxIngredients check
  selectEmoji(emojiId: string): boolean {
    if (!this.canSelectEmoji(emojiId)) return false;
    
    this.currentState.selectedEmojiIds.push(emojiId);
    return true;
  }

  deselectEmoji(emojiId: string): void {
    const index = this.currentState.selectedEmojiIds.indexOf(emojiId);
    if (index > -1) {
      this.currentState.selectedEmojiIds.splice(index, 1);
      this.currentState.maxIngredientsReached = false;
    }
  }

  // NEW: Can select emoji (public version)
  canSelectEmojiPublic(emojiId: string): boolean {
    return this.canSelectEmoji(emojiId);
  }

  // NEW: Get max ingredients for current level
  getMaxIngredientsForCurrentLevel(): number {
    if (!this.currentState.currentLevelId) return 3;
    
    const currentLevel = this.levels.get(this.currentState.currentLevelId);
    return currentLevel?.maxIngredients || 3;
  }

  clearSelection(): void {
    this.currentState.selectedEmojiIds = [];
    this.currentState.maxIngredientsReached = false;
  }

  // UPDATED: Attempt combination with complexity tracking
  attemptCombination(): CombinationResult {
    if (this.currentState.isCombining) {
      return { success: false, reason: 'already_combining' };
    }
    
    this.currentState.attempts++;
    this.currentState.isCombining = true;
    
    // NEW: Use validation function
    const validation = this.validateCombinationAttempt(this.currentState.selectedEmojiIds);
    if (!validation.isValid) {
      this.currentState.isCombining = false;
      return { 
        success: false, 
        reason: validation.error?.includes('Maximum') ? 'too_many_ingredients' : 'need_more_emojis',
        combination: undefined
      };
    }
    
    const possibleCombinations = this.findPossibleCombinations(
      this.currentState.selectedEmojiIds
    );
    
    if (possibleCombinations.length === 0) {
      this.currentState.isCombining = false;
      this.updateSessionStats(false, this.currentState.selectedEmojiIds.length);
      return { success: false, reason: 'invalid_combination' };
    }
    
    const combination = this.prioritizeCombination(possibleCombinations);
    const resultEmoji = this.emojis.get(combination.result);
    
    if (!resultEmoji) {
      this.currentState.isCombining = false;
      this.updateSessionStats(false, this.currentState.selectedEmojiIds.length);
      return { success: false, reason: 'unknown_result' };
    }
    
    this.trackCombinationDiscovery(combination);
    
    if (resultEmoji.isBase && !this.currentState.inventory.includes(combination.result)) {
      this.currentState.inventory.push(combination.result);
    }
    
    // NEW: Track complex combinations
    if (this.currentState.selectedEmojiIds.length >= 4) {
      this.playerProgress.totalComplexCombinations++;
      this.updateHighestComplexity(this.currentState.selectedEmojiIds.length);
    }
    
    // NEW: Update session stats
    this.updateSessionStats(true, this.currentState.selectedEmojiIds.length);
    
    if (this.settings.autoClearSelection) {
      this.clearSelection();
    }
    
    let isTargetReached = false;
    let score = 0;
    let stars = 0;
    let complexityBonus = 0;
    
    if (this.currentState.currentLevelId) {
      const currentLevel = this.levels.get(this.currentState.currentLevelId)!;
      if (combination.result === currentLevel.targetEmojiId) {
        this.currentState.isComplete = true;
        ({ score, stars, complexityBonus } = this.calculateScoreWithComplexity(currentLevel, combination));
        this.saveLevelComplete(currentLevel.id, stars, score);
      }
    }
    
    this.currentState.isCombining = false;
    
    return {
      success: true,
      combination,
      resultEmoji,
      isTargetReached,
      score,
      stars,
      complexityBonus,
      newDiscovery: !this.currentState.discoveredCombinations.includes(combination.id)
    };
  }

  // NEW: Update session statistics
  private updateSessionStats(success: boolean, ingredientCount: number): void {
    this.sessionStats.totalCombinations++;
    
    if (ingredientCount >= 4) {
      this.sessionStats.complexCombinations++;
    }
    
    // Update average ingredients
    const currentTotal = this.sessionStats.averageIngredients * (this.sessionStats.totalCombinations - 1);
    this.sessionStats.averageIngredients = (currentTotal + ingredientCount) / this.sessionStats.totalCombinations;
    
    // Update success rate
    const successCount = this.sessionStats.successRate * (this.sessionStats.totalCombinations - 1);
    this.sessionStats.successRate = (successCount + (success ? 1 : 0)) / this.sessionStats.totalCombinations;
    
    // Save session stats periodically
    if (this.sessionStats.totalCombinations % 10 === 0) {
      this.saveSessionStats();
    }
  }

  // NEW: Update highest complexity
  private updateHighestComplexity(ingredientCount: number): void {
    let complexityLevel = 1;
    if (ingredientCount === 2) complexityLevel = 1;
    else if (ingredientCount === 3) complexityLevel = 2;
    else if (ingredientCount === 4) complexityLevel = 3;
    else if (ingredientCount === 5) complexityLevel = 4;
    else complexityLevel = 5;
    
    if (complexityLevel > this.playerProgress.highestComplexity) {
      this.playerProgress.highestComplexity = complexityLevel;
    }
  }

  private findPossibleCombinations(selectedEmojiIds: string[]): Combination[] {
    const results: Combination[] = [];
    const sortedIds = [...selectedEmojiIds].sort();
    
    for (const combo of this.combinations.values()) {
      if (combo.ingredients.length !== sortedIds.length) continue;
      
      const sortedIngredients = [...combo.ingredients].sort();
      if (this.arraysEqual(sortedIds, sortedIngredients)) {
        results.push(combo);
      }
    }
    
    return results;
  }

  private prioritizeCombination(combinations: Combination[]): Combination {
    const undiscovered = combinations.filter(
      combo => !this.currentState.discoveredCombinations.includes(combo.id)
    );
    
    if (undiscovered.length > 0) {
      if (this.currentState.currentLevelId) {
        const currentLevel = this.levels.get(this.currentState.currentLevelId);
        const targetCombo = undiscovered.find(
          combo => combo.result === currentLevel?.targetEmojiId
        );
        if (targetCombo) return targetCombo;
      }
      return undiscovered[0];
    }
    
    return combinations[0];
  }

  private trackCombinationDiscovery(combination: Combination): void {
    if (!this.currentState.discoveredCombinations.includes(combination.id)) {
      this.currentState.discoveredCombinations.push(combination.id);
      this.saveDiscoveredCombinations();
    }
  }

  // NEW: Enhanced score calculation with complexity
  calculateScoreWithComplexity(level: Level, combination: Combination): { 
    score: number; 
    stars: number;
    complexityBonus: number;
  } {
    const difficultySetting = DIFFICULTY_SETTINGS[level.difficulty] || DIFFICULTY_SETTINGS.medium;
    const baseScore = level.baseScore * difficultySetting.baseScoreMultiplier;
    
    // Attempt penalty
    const attemptPenalty = Math.min(this.currentState.attempts * 10, 100);
    
    // Hint penalty
    const hintPenalty = this.currentState.usedHints * 20;
    
    // Complexity bonus for complex combinations
    let complexityBonus = 0;
    if (combination.ingredients.length >= 4) {
      complexityBonus = 25; // Base bonus for complex combination
      if (combination.ingredients.length === 5) {
        complexityBonus = 50; // Extra bonus for 5-ingredient combinations
      }
    }
    
    // Bonus for using fewer ingredients than max allowed
    const ingredientEfficiencyBonus = level.maxIngredients > combination.ingredients.length 
      ? (level.maxIngredients - combination.ingredients.length) * 5 
      : 0;
    
    const finalScore = Math.max(
      50,
      baseScore - attemptPenalty - hintPenalty + complexityBonus + ingredientEfficiencyBonus
    );
    
    // Calculate stars based on attempts
    let stars = 3;
    if (this.currentState.attempts > difficultySetting.maxAttemptsFor3Stars * 0.5) stars = 2;
    if (this.currentState.attempts > difficultySetting.maxAttemptsFor3Stars) stars = 1;
    if (this.currentState.usedHints > 2) stars = Math.max(1, stars - 1);
    
    return { 
      score: Math.round(finalScore), 
      stars,
      complexityBonus
    };
  }

  // Keep old method for compatibility
  calculateScore(level: Level): { score: number; stars: number } {
    const result = this.calculateScoreWithComplexity(level, { 
      id: '', 
      ingredients: [], 
      result: '', 
      category: '',
      complexity: 1 
    });
    return { score: result.score, stars: result.stars };
  }

  // UPDATED: Enhanced hint system with complexity hints
  async useHint(): Promise<HintResult> {
    if (!this.currentState.currentLevelId) {
      return { type: 'none' };
    }
    
    const currentLevel = this.levels.get(this.currentState.currentLevelId)!;
    
    if (this.currentState.usedHints >= currentLevel.maxHints) {
      return { type: 'none' };
    }
    
    this.currentState.usedHints++;
    
    // Early attempts: Show ingredient hint
    if (this.currentState.attempts === 0) {
      const targetCombo = this.findTargetCombination(currentLevel);
      if (targetCombo) {
        const randomIngredient = targetCombo.ingredients[
          Math.floor(Math.random() * targetCombo.ingredients.length)
        ];
        const emoji = this.emojis.get(randomIngredient);
        return { 
          type: 'ingredient', 
          data: { emojiId: randomIngredient, emoji }
        };
      }
    } 
    // Mid attempts: Show combination size hint
    else if (this.currentState.attempts >= 3 && this.currentState.attempts < 6) {
      const targetCombo = this.findTargetCombination(currentLevel);
      if (targetCombo) {
        return { 
          type: 'combination', 
          data: { count: targetCombo.ingredients.length }
        };
      }
    }
    // Many attempts: Show complexity hint (if enabled in settings)
    else if (this.currentState.attempts >= 6 && this.settings.showComplexityHints) {
      const targetCombo = this.findTargetCombination(currentLevel);
      if (targetCombo && targetCombo.ingredients.length >= 3) {
        return { 
          type: 'complexity', 
          data: { 
            min: Math.max(2, targetCombo.ingredients.length - 1),
            max: targetCombo.ingredients.length 
          }
        };
      }
    }
    
    return { type: 'none' };
  }

  private findTargetCombination(level: Level): Combination | undefined {
    for (const combo of this.combinations.values()) {
      if (combo.result === level.targetEmojiId) {
        const allIngredientsAvailable = combo.ingredients.every(
          ingredient => level.availableEmojiIds.includes(ingredient)
        );
        if (allIngredientsAvailable) {
          return combo;
        }
      }
    }
    return undefined;
  }

  // UPDATED: Load level with maxIngredients initialization
  loadLevel(levelId: string): boolean {
    const level = this.levels.get(levelId);
    if (!level) return false;
    
    if (level.isLocked && !this.playerProgress.unlockedPacks.includes(level.packId)) {
      return false;
    }
    
    this.currentState = {
      currentLevelId: levelId,
      selectedEmojiIds: [],
      discoveredCombinations: [...this.currentState.discoveredCombinations],
      inventory: level.availableEmojiIds.filter(id => {
        const emoji = this.emojis.get(id);
        return emoji?.isBase;
      }),
      attempts: 0,
      usedHints: 0,
      isComplete: false,
      isCombining: false,
      maxIngredientsReached: false
    };
    
    this.playerProgress.lastPlayedLevel = levelId;
    
    return true;
  }

  getCurrentLevel(): Level | null {
    if (!this.currentState.currentLevelId) return null;
    return this.levels.get(this.currentState.currentLevelId) || null;
  }

  getAvailableEmojis(): Emoji[] {
    if (!this.currentState.currentLevelId) return [];
    
    const level = this.levels.get(this.currentState.currentLevelId)!;
    const availableEmojis = level.availableEmojiIds
      .map(id => this.emojis.get(id))
      .filter((emoji): emoji is Emoji => emoji !== undefined);
    
    return availableEmojis;
  }

  isEmojiUnlocked(emojiId: string): boolean {
    const emoji = this.emojis.get(emojiId);
    if (!emoji) return false;
    
    if (emoji.isBase) return true;
    
    return this.currentState.discoveredCombinations.some(comboId => {
      const combo = this.combinations.get(comboId);
      return combo?.result === emojiId;
    });
  }

  // ========== PACK UNLOCKING LOGIC ==========
  
  private checkAndUnlockPacks(): void {
    // Get all packs that have an unlock cost
    const allPacks = Array.from(this.packs.values())
      .filter(pack => pack.unlockCost !== undefined)
      .sort((a, b) => (a.unlockCost || 0) - (b.unlockCost || 0));
    
    let unlockedAny = false;
    
    for (const pack of allPacks) {
      // Skip if already unlocked
      if (this.playerProgress.unlockedPacks.includes(pack.id)) {
        continue;
      }
      
      // Check if player has enough stars to unlock
      if (pack.unlockCost && this.playerProgress.totalStars >= pack.unlockCost) {
        // Add to unlocked packs
        this.playerProgress.unlockedPacks.push(pack.id);
        unlockedAny = true;
      }
    }
    
    // Save if any packs were unlocked
    if (unlockedAny) {
      this.saveProgress();
    }
  }

  unlockPack(packId: string): boolean {
    const pack = this.packs.get(packId);
    if (!pack) {
      return false;
    }
    
    if (this.playerProgress.unlockedPacks.includes(packId)) {
      return false;
    }
    
    if (pack.unlockCost && this.playerProgress.totalStars >= pack.unlockCost) {
      this.playerProgress.unlockedPacks.push(packId);
      this.saveProgress();
      return true;
    } else {
      return false;
    }
  }

  private saveLevelComplete(levelId: string, stars: number, score: number): void {
    const existing = this.playerProgress.completedLevels[levelId];
    
    if (!existing || score > existing.bestScore) {
      const level = this.levels.get(levelId);
      const currentLevel = this.getCurrentLevel();
      
      this.playerProgress.completedLevels[levelId] = {
        stars: Math.max(stars, existing?.stars || 0),
        bestScore: score,
        attempts: this.currentState.attempts,
        completedAt: Date.now(),
        complexityBonus: currentLevel?.maxIngredients && currentLevel.maxIngredients >= 4 ? 
          (currentLevel.maxIngredients - 2) * 10 : 0
      };
      
      this.updateTotalStars();
      this.unlockDependentLevels(levelId);
      this.checkAndUnlockPacks();
      this.saveProgress();
    }
  }

  private updateTotalStars(): void {
    let total = 0;
    for (const level of Object.values(this.playerProgress.completedLevels)) {
      total += level.stars;
    }
    this.playerProgress.totalStars = total;
  }

  private unlockDependentLevels(completedLevelId: string): void {
    for (const [levelId, level] of this.levels.entries()) {
      if (level.dependencies?.includes(completedLevelId)) {
        const updatedLevel = { ...level, isLocked: false };
        this.levels.set(levelId, updatedLevel);
      }
    }
  }

  // ====== Storage Methods ======
  
  async saveProgress(): Promise<void> {
    try {
      await AsyncStorage.setItem(
        this.STORAGE_KEYS.PLAYER_PROGRESS,
        JSON.stringify(this.playerProgress)
      );
      
      await AsyncStorage.setItem(
        this.STORAGE_KEYS.DISCOVERED_COMBOS,
        JSON.stringify(this.currentState.discoveredCombinations)
      );
      
      await AsyncStorage.setItem(
        this.STORAGE_KEYS.INVENTORY,
        JSON.stringify(this.currentState.inventory)
      );
      
      await this.saveSessionStats();
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  }

  async loadProgress(): Promise<void> {
    try {
      const [progressData, discoveredData, inventoryData, settingsData, statsData] = await Promise.all([
        AsyncStorage.getItem(this.STORAGE_KEYS.PLAYER_PROGRESS),
        AsyncStorage.getItem(this.STORAGE_KEYS.DISCOVERED_COMBOS),
        AsyncStorage.getItem(this.STORAGE_KEYS.INVENTORY),
        AsyncStorage.getItem(this.STORAGE_KEYS.SETTINGS),
        AsyncStorage.getItem(this.STORAGE_KEYS.SESSION_STATS)
      ]);
      
      if (progressData) {
        const raw = JSON.parse(progressData);

        this.playerProgress = {
          completedLevels: raw.completedLevels ?? {},
          totalStars: Number(raw.totalStars) || 0,
          unlockedPacks: Array.isArray(raw.unlockedPacks) ? raw.unlockedPacks : ['beginner'],
          lastPlayedLevel: raw.lastPlayedLevel ?? null,
          totalComplexCombinations: Number(raw.totalComplexCombinations) || 0,
          highestComplexity: Number(raw.highestComplexity) || 0
        };
        
        this.updateTotalStars();
        this.checkAndUnlockPacks();
      }
      
      if (discoveredData) {
        try {
          const parsed = JSON.parse(discoveredData);
          this.currentState.discoveredCombinations = Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          this.currentState.discoveredCombinations = [];
        }
      }
      
      if (inventoryData) {
        try {
          const parsed = JSON.parse(inventoryData);
          this.currentState.inventory = Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          this.currentState.inventory = [];
        }
      }
      
      if (settingsData) {
        const raw = JSON.parse(settingsData);

        this.settings = {
          sound: this.toBool(raw.sound, true),
          music: this.toBool(raw.music, true),
          vibration: this.toBool(raw.vibration, true),
          notifications: this.toBool(raw.notifications, false),
          showComplexityHints: this.toBool(raw.showComplexityHints, true),
          autoClearSelection: this.toBool(raw.autoClearSelection, false)
        };
      }
      
      if (statsData) {
        try {
          const raw = JSON.parse(statsData);
          this.sessionStats = {
            totalCombinations: Number(raw.totalCombinations) || 0,
            complexCombinations: Number(raw.complexCombinations) || 0,
            averageIngredients: Number(raw.averageIngredients) || 0,
            successRate: Number(raw.successRate) || 0,
            favoriteEmoji: raw.favoriteEmoji,
            timePlayed: Number(raw.timePlayed) || 0
          };
        } catch (e) {
          this.sessionStats = {
            totalCombinations: 0,
            complexCombinations: 0,
            averageIngredients: 0,
            successRate: 0,
            favoriteEmoji: undefined,
            timePlayed: 0
          };
        }
      }
      
      // Ensure beginner pack is always unlocked
      if (!this.playerProgress.unlockedPacks.includes('beginner')) {
        this.playerProgress.unlockedPacks.push('beginner');
      }
      
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
  }

  async saveSessionStats(): Promise<void> {
    try {
      await AsyncStorage.setItem(
        this.STORAGE_KEYS.SESSION_STATS,
        JSON.stringify(this.sessionStats)
      );
    } catch (error) {
      console.error('Failed to save session stats:', error);
    }
  }

  async saveDiscoveredCombinations(): Promise<void> {
    try {
      await AsyncStorage.setItem(
        this.STORAGE_KEYS.DISCOVERED_COMBOS,
        JSON.stringify(this.currentState.discoveredCombinations)
      );
    } catch (error) {
      console.error('Failed to save discovered combinations:', error);
    }
  }

  async saveSettings(): Promise<void> {
    try {
      await AsyncStorage.setItem(
        this.STORAGE_KEYS.SETTINGS,
        JSON.stringify(this.settings)
      );
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  }

  async resetProgress(): Promise<void> {
    try {
      this.playerProgress = {
        completedLevels: {},
        totalStars: 0,
        unlockedPacks: ['beginner'],
        lastPlayedLevel: null,
        totalComplexCombinations: 0,
        highestComplexity: 0
      };
      
      this.currentState.discoveredCombinations = [];
      this.currentState.inventory = [];
      
      this.sessionStats = {
        totalCombinations: 0,
        complexCombinations: 0,
        averageIngredients: 0,
        successRate: 0,
        favoriteEmoji: undefined,
        timePlayed: 0
      };
      
      await this.saveProgress();
      
      for (const [levelId, level] of this.levels.entries()) {
        const shouldBeLocked = level.packId !== 'beginner' || level.order > 1;
        const updatedLevel = { ...level, isLocked: shouldBeLocked };
        this.levels.set(levelId, updatedLevel);
      }
      
      for (const [packId, pack] of this.packs.entries()) {
        const shouldBeUnlocked = packId === 'beginner';
        const updatedPack = { ...pack, isUnlocked: shouldBeUnlocked };
        this.packs.set(packId, updatedPack);
      }
      
    } catch (error) {
      console.error('Failed to reset progress:', error);
    }
  }

  // ====== Helper Methods ======
  
  private toBool(value: any, fallback = false): boolean {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') return value === 'true';
    return fallback;
  }

  private arraysEqual(a: string[], b: string[]): boolean {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  getGameState(): GameState {
    return {
      ...this.currentState,
      isComplete: Boolean(this.currentState.isComplete),
      isCombining: Boolean(this.currentState.isCombining),
      maxIngredientsReached: Boolean(this.currentState.maxIngredientsReached)
    };
  }

  getPlayerProgress(): PlayerProgress {
    return { ...this.playerProgress };
  }

  getSettings(): GameSettings {
    return { ...this.settings };
  }

  // NEW: Get session statistics
  getSessionStats(): SessionStats {
    return { ...this.sessionStats };
  }

  // NEW: Update time played
  updateTimePlayed(seconds: number): void {
    this.sessionStats.timePlayed += seconds;
    if (this.sessionStats.timePlayed % 60 === 0) { // Save every minute
      this.saveSessionStats();
    }
  }

  updateSettings(settings: Partial<GameSettings>): void {
    this.settings = { ...this.settings, ...settings };
    this.saveSettings();
  }

  getLevel(levelId: string): Level | undefined {
    const level = this.levels.get(levelId);
    if (!level) return undefined;
    
    return {
      ...level,
      isLocked: Boolean(level.isLocked)
    };
  }

  getPack(packId: string): Pack | undefined {
    const pack = this.packs.get(packId);
    if (!pack) return undefined;
    
    return {
      ...pack,
      isUnlocked: this.playerProgress.unlockedPacks.includes(packId)
    };
  }

  getAllPacks(): Pack[] {
    return Array.from(this.packs.values()).map(pack => ({
      ...pack,
      isUnlocked: this.playerProgress.unlockedPacks.includes(pack.id)
    }));
  }

  getLevelsByPack(packId: string): Level[] {
    return Array.from(this.levels.values())
      .filter(level => level.packId === packId)
      .map(level => ({
        ...level,
        isLocked: Boolean(level.isLocked)
      }))
      .sort((a, b) => a.order - b.order);
  }
  
  getCurrentGameState(): {
    currentLevel: Level | null;
    selectedEmojis: Emoji[];
    availableEmojis: Emoji[];
    isComplete: boolean;
    attempts: number;
    usedHints: number;
    maxIngredientsReached: boolean;
  } {
    const currentLevel = this.getCurrentLevel();
    const selectedEmojis = this.currentState.selectedEmojiIds
      .map(id => this.emojis.get(id))
      .filter((emoji): emoji is Emoji => emoji !== undefined);
    
    return {
      currentLevel,
      selectedEmojis,
      availableEmojis: this.getAvailableEmojis(),
      isComplete: Boolean(this.currentState.isComplete),
      attempts: this.currentState.attempts,
      usedHints: this.currentState.usedHints,
      maxIngredientsReached: Boolean(this.currentState.maxIngredientsReached)
    };
  }
}