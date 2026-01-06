import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GameEngine } from '../engine/GameEngine';
import { 
  GameState, 
  PlayerProgress, 
  GameSettings, 
  Level, 
  Pack, 
  Emoji,
  CombinationResult,
  HintResult
} from '../types/game';

// Define the context value type
interface GameContextType {
  // Engine instance
  engine: GameEngine;
  
  // State
  gameState: GameState;
  playerProgress: PlayerProgress;
  settings: GameSettings;
  
  // Current level info
  currentLevel: Level | null;
  availableEmojis: Emoji[];
  selectedEmojis: Emoji[];
  
  // Game methods
  selectEmoji: (emojiId: string) => boolean;
  deselectEmoji: (emojiId: string) => void;
  clearSelection: () => void;
  attemptCombination: () => CombinationResult;
  useHint: () => Promise<HintResult>;
  loadLevel: (levelId: string) => boolean;
  unlockPack: (packId: string) => boolean;
  
  // NEW METHODS NEEDED FOR GameplayScreen
  resetLevel: () => void; // Reset current level
  getAvailableEmojis: () => Emoji[]; // Get available emojis for current level
  getEmojiById: (emojiId: string) => Emoji | undefined; // Get emoji by ID
  
  // Progress methods
  getLevel: (levelId: string) => Level | undefined;
  getPack: (packId: string) => Pack | undefined;
  getAllPacks: () => Pack[];
  getLevelsByPack: (packId: string) => Level[];
  
  // Settings methods
  updateSettings: (settings: Partial<GameSettings>) => void;
  
  // Utility methods
  isEmojiUnlocked: (emojiId: string) => boolean;
  calculateScore: (level: Level) => { score: number; stars: number };
  getCurrentGameState: () => {
    currentLevel: Level | null;
    selectedEmojis: Emoji[];
    availableEmojis: Emoji[];
    isComplete: boolean;
    attempts: number;
    usedHints: number;
  };
  
  // Reset
  resetProgress: () => Promise<void>;
  
  // Loading state
  isLoading: boolean;
}

// Create the context
const GameContext = createContext<GameContextType | undefined>(undefined);

// Props for provider
interface GameProviderProps {
  children: ReactNode;
}

// Create the provider component
export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [engine] = useState(() => new GameEngine());
  const [isLoading, setIsLoading] = useState(true);
  
  
  // State that will trigger re-renders
  const [gameState, setGameState] = useState<GameState>(engine.getGameState());
  const [playerProgress, setPlayerProgress] = useState<PlayerProgress>(engine.getPlayerProgress());
  const [settings, setSettings] = useState<GameSettings>(engine.getSettings());
  const [currentLevel, setCurrentLevel] = useState<Level | null>(engine.getCurrentLevel());
  const [availableEmojis, setAvailableEmojis] = useState<Emoji[]>(engine.getAvailableEmojis());
  const [selectedEmojis, setSelectedEmojis] = useState<Emoji[]>([]);

  // Initialize and load progress
  useEffect(() => {
    const initialize = async () => {
      setIsLoading(true);
      try {
        // The engine loads progress in its constructor
        // Wait a moment to ensure loading is complete
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Update state from engine
        updateStateFromEngine();
      } catch (error) {
        console.error('Failed to initialize game:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initialize();
  }, []);

  // Helper to update all state from engine
  const updateStateFromEngine = () => {
    setGameState(engine.getGameState());
    setPlayerProgress(engine.getPlayerProgress());
    setSettings(engine.getSettings());
    setCurrentLevel(engine.getCurrentLevel());
    setAvailableEmojis(engine.getAvailableEmojis());
    
    // Update selected emojis
    const selectedIds = engine.getGameState().selectedEmojiIds;
    const selected = selectedIds
      .map(id => getEmojiById(id))
      .filter((emoji): emoji is Emoji => emoji !== undefined);
    setSelectedEmojis(selected);
  };

  // Save progress whenever state changes
  useEffect(() => {
    if (!isLoading) {
      engine.saveProgress().catch(console.error);
    }
  }, [gameState, playerProgress, settings, isLoading]);

  // NEW METHODS FOR GameplayScreen
  const getAvailableEmojis = (): Emoji[] => {
    return engine.getAvailableEmojis();
  };

  const getEmojiById = (emojiId: string): Emoji | undefined => {
    // Access the private emojis map through the engine
    // We need to cast to any to access private property
    const emojiMap = (engine as any).emojis as Map<string, Emoji>;
    return emojiMap.get(emojiId);
  };

  const resetLevel = (): void => {
    const currentLevelId = engine.getGameState().currentLevelId;
    if (currentLevelId) {
      engine.loadLevel(currentLevelId);
      updateStateFromEngine();
    }
  };

  // Existing wrapped methods that update state
  const selectEmoji = (emojiId: string): boolean => {
    const result = engine.selectEmoji(emojiId);
    if (result) {
      updateStateFromEngine();
    }
    return result;
  };

  const deselectEmoji = (emojiId: string): void => {
    engine.deselectEmoji(emojiId);
    updateStateFromEngine();
  };

  const clearSelection = (): void => {
    engine.clearSelection();
    updateStateFromEngine();
  };

  const attemptCombination = (): CombinationResult => {
    const result = engine.attemptCombination();
    updateStateFromEngine();
    return result;
  };

  const useHint = async (): Promise<HintResult> => {
    const result = await engine.useHint();
    updateStateFromEngine();
    return result;
  };

  const loadLevel = (levelId: string): boolean => {
    const result = engine.loadLevel(levelId);
    if (result) {
      updateStateFromEngine();
    }
    return result;
  };

  const unlockPack = (packId: string): boolean => {
    const result = engine.unlockPack(packId);
    if (result) {
      updateStateFromEngine();
    }
    return result;
  };

  const updateSettings = (newSettings: Partial<GameSettings>) => {
    engine.updateSettings(newSettings);
    setSettings(engine.getSettings());
  };

  const resetProgress = async (): Promise<void> => {
    await engine.resetProgress();
    updateStateFromEngine();
  };

  // Pass-through methods
  const getLevel = (levelId: string) => engine.getLevel(levelId);
  const getPack = (packId: string) => engine.getPack(packId);
  const getAllPacks = () => engine.getAllPacks();
  const getLevelsByPack = (packId: string) => engine.getLevelsByPack(packId);
  const isEmojiUnlocked = (emojiId: string) => engine.isEmojiUnlocked(emojiId);
  const calculateScore = (level: Level) => engine.calculateScore(level);
  const getCurrentGameState = () => engine.getCurrentGameState();

  // Context value
  const contextValue: GameContextType = {
    engine,
    gameState,
    playerProgress,
    settings,
    currentLevel,
    availableEmojis,
    selectedEmojis,
    selectEmoji,
    deselectEmoji,
    clearSelection,
    attemptCombination,
    useHint,
    loadLevel,
    unlockPack,
    // NEW METHODS
    resetLevel,
    getAvailableEmojis,
    getEmojiById,
    // Existing methods
    getLevel,
    getPack,
    getAllPacks,
    getLevelsByPack,
    updateSettings,
    isEmojiUnlocked,
    calculateScore,
    getCurrentGameState,
    resetProgress,
    isLoading
  };

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  );
};

// Custom hook to use the game context
export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

// Optional: Hook for specific game state
export const useGameState = () => {
  const context = useGame();
  return {
    gameState: context.gameState,
    currentLevel: context.currentLevel,
    availableEmojis: context.availableEmojis,
    selectedEmojis: context.selectedEmojis,
    selectEmoji: context.selectEmoji,
    deselectEmoji: context.deselectEmoji,
    clearSelection: context.clearSelection,
    attemptCombination: context.attemptCombination,
    useHint: context.useHint,
    loadLevel: context.loadLevel,
    resetLevel: context.resetLevel, // Added
    getAvailableEmojis: context.getAvailableEmojis, // Added
    getEmojiById: context.getEmojiById // Added
  };
};

// Optional: Hook for player progress
export const usePlayerProgress = () => {
  const context = useGame();
  return {
    playerProgress: context.playerProgress,
    unlockPack: context.unlockPack,
    getLevel: context.getLevel,
    getPack: context.getPack,
    getAllPacks: context.getAllPacks,
    getLevelsByPack: context.getLevelsByPack,
    isEmojiUnlocked: context.isEmojiUnlocked,
    resetProgress: context.resetProgress
  };
};

// Optional: Hook for settings
export const useGameSettings = () => {
  const context = useGame();
  return {
    settings: context.settings,
    updateSettings: context.updateSettings
  };
};