// src/storage/GameStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlayerProgress } from '../types/game';

const STORAGE_KEYS = {
  PLAYER_PROGRESS: '@EvoMoji/playerProgress',
  SETTINGS: '@EvoMoji/settings',
  DISCOVERED_COMBOS: '@EvoMoji/discoveredCombinations'
};

export class GameStorage {
  static async savePlayerProgress(progress: PlayerProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.PLAYER_PROGRESS,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  }
  
  static async loadPlayerProgress(): Promise<PlayerProgress | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PLAYER_PROGRESS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load progress:', error);
      return null;
    }
  }
  
  static async saveDiscoveredCombinations(combinations: string[]): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.DISCOVERED_COMBOS,
        JSON.stringify(combinations)
      );
    } catch (error) {
      console.error('Failed to save combinations:', error);
    }
  }
  
  static async resetProgress(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    } catch (error) {
      console.error('Failed to reset progress:', error);
    }
  }
}