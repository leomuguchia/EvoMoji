// src/utils/gameUtils.ts

import { Emoji, Level, Combination, ComplexityRating, HintResult } from '../types/game';

// Complexity ratings
export const COMPLEXITY_RATINGS: ComplexityRating[] = [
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

// Get complexity rating for a level
export const getComplexityRating = (level: Level): ComplexityRating => {
  const maxIngredients = level.maxIngredients || 3;
  
  for (const rating of COMPLEXITY_RATINGS) {
    if (maxIngredients >= rating.minIngredients && maxIngredients <= rating.maxIngredients) {
      return rating;
    }
  }
  
  return COMPLEXITY_RATINGS[1]; // Default to Normal
};

// Calculate score with complexity bonus
export const calculateScore = (
  baseScore: number,
  attempts: number,
  hintsUsed: number,
  maxIngredients: number,
  usedComplexCombination: boolean = false
): number => {
  // Base penalties
  const attemptPenalty = Math.min(attempts * 10, 100);
  const hintPenalty = hintsUsed * 20;
  
  // Complexity bonus
  let complexityBonus = 0;
  if (maxIngredients >= 4) {
    complexityBonus = 50; // Bonus for playing complex levels
  }
  if (usedComplexCombination && maxIngredients >= 4) {
    complexityBonus += 25; // Bonus for using complex combination
  }
  
  const finalScore = Math.max(50, baseScore - attemptPenalty - hintPenalty + complexityBonus);
  return finalScore;
};

// Check if emoji can be selected
export const canSelectEmoji = (
  emojiId: string,
  selectedEmojiIds: string[],
  maxIngredients: number,
  emoji?: Emoji
): boolean => {
  // Already selected
  if (selectedEmojiIds.includes(emojiId)) {
    return true; // Can deselect
  }
  
  // Max ingredients reached
  if (selectedEmojiIds.length >= maxIngredients) {
    return false;
  }
  
  // Emoji not found
  if (!emoji) {
    return false;
  }
  
  return true;
};

// Validate combination attempt
export const validateCombinationAttempt = (
  selectedEmojiIds: string[],
  maxIngredients: number
): { isValid: boolean; error?: string } => {
  if (selectedEmojiIds.length < 2) {
    return { isValid: false, error: 'Need at least 2 emojis to combine' };
  }
  
  if (selectedEmojiIds.length > maxIngredients) {
    return { isValid: false, error: `Maximum ${maxIngredients} ingredients allowed` };
  }
  
  return { isValid: true };
};

// Find combination by ingredients
export const findCombination = (
  selectedEmojiIds: string[],
  combinations: Combination[]
): Combination | null => {
  const sortedIngredients = [...selectedEmojiIds].sort();
  
  return combinations.find(combo => {
    const sortedComboIngredients = [...combo.ingredients].sort();
    if (sortedIngredients.length !== sortedComboIngredients.length) return false;
    
    return sortedIngredients.every((id, index) => id === sortedComboIngredients[index]);
  }) || null;
};

// Get difficulty color
export const getDifficultyColor = (difficulty: Level['difficulty']): string => {
  switch (difficulty) {
    case 'easy': return '#4CAF50';
    case 'medium': return '#2196F3';
    case 'hard': return '#FF9800';
    case 'expert': return '#F44336';
    case 'master': return '#9C27B0';
    default: return '#757575';
  }
};

// Get hint message based on type
export const getHintMessage = (hintResult: HintResult): string => {
  switch (hintResult.type) {
    case 'ingredient':
      return `💡 You need ${hintResult.data?.emoji?.symbol || 'this emoji'}`;
    case 'combination':
      return `💡 Try combining ${hintResult.data?.count || 2} ingredients`;
    case 'complexity':
      return `💡 Try ${hintResult.data?.min}-${hintResult.data?.max} ingredients`;
    default:
      return 'No hint available';
  }
};

// Check if level is complex
export const isComplexLevel = (level: Level): boolean => {
  return (level.maxIngredients || 3) > 3;
};

// Get star rating
export const calculateStars = (
  attempts: number,
  hintsUsed: number,
  maxIngredients: number
): number => {
  // Adjust thresholds based on complexity
  let thresholds = {
    threeStars: 5,
    twoStars: 10
  };
  
  if (maxIngredients >= 4) {
    thresholds = {
      threeStars: 8,
      twoStars: 15
    };
  }
  
  if (maxIngredients >= 5) {
    thresholds = {
      threeStars: 10,
      twoStars: 20
    };
  }
  
  if (attempts <= thresholds.threeStars && hintsUsed <= 1) return 3;
  if (attempts <= thresholds.twoStars && hintsUsed <= 2) return 2;
  return 1;
};