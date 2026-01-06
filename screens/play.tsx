// src/screens/PlayScreen.tsx
import React, { useState, useCallback, useEffect, use } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Modal,
} from 'react-native';
import { useGame } from '../src/context/GameContext';
import GameplayScreen from './gameplay';
import HelpScreen from './help';

type ScreenMode = 'LEVEL_SELECT' | 'GAMEPLAY' | 'HELP';

export default function PlayScreen() {
  const [screenMode, setScreenMode] = useState<ScreenMode>('LEVEL_SELECT');
  const [showHelp, setShowHelp] = useState(false); // ADDED: Help screen state
  const { 
    currentLevel, 
    playerProgress, 
    getAllPacks,
    getLevelsByPack,
    loadLevel,
    getEmojiById,
    getPack,
    resetLevel,
    unlockPack,
    isLoading
  } = useGame();
  
  console.log('PlayScreen - Player Progress:', {
    totalStars: playerProgress.totalStars,
    completedLevels: Object.keys(playerProgress.completedLevels).length,
    unlockedPacks: playerProgress.unlockedPacks,
    isLoading: isLoading
  });
  
  const [selectedPack, setSelectedPack] = useState('beginner');
  const [animation] = useState(new Animated.Value(1));

  const packs = getAllPacks();
  console.log('Available packs:', packs.map(p => ({
    id: p.id,
    name: p.name,
    isUnlocked: p.isUnlocked,
    unlockCost: p.unlockCost
  })));

  const handleDebugUnlock = () => {
    console.log('=== DEBUG: MANUAL PACK UNLOCK ===');
    console.log('Current stars:', playerProgress.totalStars);
    console.log('Current unlocked packs:', playerProgress.unlockedPacks);
    
    const success = unlockPack('elements');
    console.log('Manual unlock success?', success);
    
    const updatedPacks = getAllPacks();
    console.log('Updated packs:', updatedPacks.map(p => ({
      id: p.id,
      name: p.name,
      isUnlocked: p.isUnlocked,
      unlockCost: p.unlockCost
    })));
  };

  useEffect(() => {
    handleDebugUnlock();
  }, []);

  // ADDED: Open help screen
  const handleOpenHelp = useCallback(() => {
    setShowHelp(true);
  }, []);

  // ADDED: Close help screen
  const handleCloseHelp = useCallback(() => {
    setShowHelp(false);
  }, []);

  const levels = getLevelsByPack(selectedPack);
  const currentPack = getPack(selectedPack);

  const handleSelectLevel = useCallback((levelId: string) => {
    const success = loadLevel(levelId);
    if (success) {
      Animated.sequence([
        Animated.timing(animation, {
          toValue: 0.95,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(animation, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setScreenMode('GAMEPLAY');
      });
    } else {
      console.log('Failed to load level:', levelId);
    }
  }, [loadLevel, animation]);

  const handleBackToLevelSelect = useCallback(() => {
    if (currentLevel) {
      resetLevel();
    }
    setScreenMode('LEVEL_SELECT');
  }, [currentLevel, resetLevel]);

  const getStarsForLevel = (levelId: string) => {
    const progress = playerProgress.completedLevels[levelId];
    return progress?.stars || 0;
  };

  const isLevelLocked = (level: any) => {
    if (!level.isLocked) return false;
    
    if (!playerProgress.unlockedPacks.includes(level.packId)) {
      return true;
    }
    
    if (level.dependencies && level.dependencies.length > 0) {
      return level.dependencies.some((depId: string) => 
        !playerProgress.completedLevels[depId]
      );
    }
    
    return false;
  };

  // Show loading screen
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading game...</Text>
      </View>
    );
  }

  // Only show gameplay if we're in GAMEPLAY mode AND have a level loaded
  if (screenMode === 'GAMEPLAY' && currentLevel) {
    return <GameplayScreen onExit={handleBackToLevelSelect} />;
  }

  // Level selection screen with fade animation
  return (
    <View style={styles.fullContainer}>
      {/* Modal for Help Screen */}
      <Modal
        visible={showHelp}
        animationType="slide"
        onRequestClose={handleCloseHelp}
      >
        <HelpScreen onClose={handleCloseHelp} />
      </Modal>
      
      <Animated.View 
        style={[
          styles.container,
          { opacity: animation }
        ]}
      >
        {/* Header with Help Button */}
        <View style={styles.header}>
          <Text style={styles.title}>EvoMoji</Text>
          
          {/* ADDED: Help and Progress Container */}
          <View style={styles.headerRightContainer}>
            {/* Help Button */}
            <TouchableOpacity
              style={styles.helpButton}
              onPress={handleOpenHelp}
              activeOpacity={0.7}
            >
              <Text style={styles.helpIcon}>❓</Text>
            </TouchableOpacity>
            
            {/* Progress */}
            <View style={styles.progressContainer}>
              <Text style={styles.stars}>★ {playerProgress.totalStars}</Text>
            </View>
          </View>
        </View>

        {/* Rest of the existing PlayScreen JSX remains the same... */}
        {/* Pack Selection */}
        <View style={styles.packSelector}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {packs.map((pack) => (
              <TouchableOpacity
                key={pack.id}
                style={[
                  styles.packButton,
                  selectedPack === pack.id && styles.packButtonActive,
                  !pack.isUnlocked && styles.packButtonLocked
                ]}
                onPress={() => pack.isUnlocked && setSelectedPack(pack.id)}
                disabled={!pack.isUnlocked}
              >
                <Text style={styles.packIcon}>{pack.icon}</Text>
                <Text style={[
                  styles.packName,
                  selectedPack === pack.id && styles.packNameActive,
                  !pack.isUnlocked && styles.packNameLocked
                ]}>
                  {pack.name}
                </Text>
                {!pack.isUnlocked && (
                  <View style={styles.lockBadge}>
                    <Text style={styles.lockText}>🔒 {pack.unlockCost}★</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Pack Info */}
        {currentPack && (
          <View style={styles.packInfo}>
            <Text style={styles.packTitle}>{currentPack.name} Pack</Text>
            <Text style={styles.packDescription}>{currentPack.description}</Text>
          </View>
        )}

        {/* Levels */}
        <ScrollView 
          style={styles.levelsScroll}
          contentContainerStyle={styles.levelsContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Select a Level</Text>
            {currentLevel && (
              <TouchableOpacity 
                style={styles.continueButton}
                onPress={() => setScreenMode('GAMEPLAY')}
              >
                <Text style={styles.continueText}>Continue Level →</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <View style={styles.levelsGrid}>
            {levels.map((level) => {
              const stars = getStarsForLevel(level.id);
              const locked = isLevelLocked(level);
              const targetEmoji = getEmojiById(level.targetEmojiId);
              const isCurrentLevel = currentLevel?.id === level.id;
              
              return (
                <TouchableOpacity
                  key={level.id}
                  style={[
                    styles.levelCard,
                    stars > 0 && styles.levelCardCompleted,
                    locked && styles.levelCardLocked,
                    isCurrentLevel && styles.levelCardCurrent,
                  ]}
                  onPress={() => !locked && handleSelectLevel(level.id)}
                  disabled={locked}
                  activeOpacity={0.7}
                >
                  <View style={styles.levelCardContent}>
                    <Text style={styles.levelNumber}>#{level.order}</Text>
                    <Text style={styles.targetEmoji}>
                      {targetEmoji?.symbol || '🎯'}
                    </Text>
                    <View style={styles.starsContainer}>
                      {[1, 2, 3].map((star) => (
                        <Text
                          key={star}
                          style={[
                            styles.star,
                            star <= stars ? styles.starFilled : styles.starEmpty,
                          ]}
                        >
                          ★
                        </Text>
                      ))}
                    </View>
                  </View>
                  
                  {isCurrentLevel && (
                    <View style={styles.currentBadge}>
                      <Text style={styles.currentText}>▶️ Playing</Text>
                    </View>
                  )}
                  
                  {locked && !isCurrentLevel && (
                    <View style={styles.lockOverlay}>
                      <Text style={styles.lockIcon}>🔒</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
          
          {levels.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No levels in this pack yet!</Text>
            </View>
          )}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  fullContainer: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  headerRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  
  helpButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  
  helpIcon: {
    fontSize: 20,
    color: '#fff',
    elevation: 4,
    borderRadius: 22,
    padding: 6,
    backgroundColor: '#fafafa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  progressContainer: {
    backgroundColor: '#4A6FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  stars: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  packSelector: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  packButton: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    minWidth: 100,
    position: 'relative',
  },
  packButtonActive: {
    backgroundColor: '#4A6FFF',
  },
  packButtonLocked: {
    backgroundColor: '#f8f8f8',
  },
  packIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  packName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  packNameActive: {
    color: '#fff',
  },
  packNameLocked: {
    color: '#999',
  },
  lockBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  lockText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  packInfo: {
    backgroundColor: '#e8f4ff',
    padding: 15,
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 12,
  },
  packTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A6FFF',
    marginBottom: 5,
  },
  packDescription: {
    fontSize: 14,
    color: '#666',
  },
  levelsScroll: {
    flex: 1,
  },
  levelsContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  continueButton: {
    backgroundColor: '#4A6FFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  continueText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  levelsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  levelCard: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
    overflow: 'hidden',
  },
  levelCardContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelCardCompleted: {
    backgroundColor: '#f0f8ff',
    borderWidth: 2,
    borderColor: '#4A6FFF',
  },
  levelCardCurrent: {
    backgroundColor: '#e8f4ff',
    borderWidth: 3,
    borderColor: '#4A6FFF',
  },
  levelCardLocked: {
    backgroundColor: '#f0f0f0',
  },
  levelNumber: {
    fontSize: 14,
    color: '#999',
    marginBottom: 10,
  },
  targetEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  starsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 10,
  },
  star: {
    fontSize: 16,
    marginHorizontal: 2,
  },
  starFilled: {
    color: '#FFD700',
  },
  starEmpty: {
    color: '#ddd',
  },
  currentBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#4A6FFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  currentText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  lockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    fontSize: 32,
    color: '#999',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    fontStyle: 'italic',
  },
});