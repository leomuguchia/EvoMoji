// src/screens/GameplayScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { useGame  } from '../src/context/GameContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LevelCompleteModal } from '../components/LevelComplete';
import type { LevelCompleteData } from '../src/types/game';

interface GameplayScreenProps {
  onExit?: () => void;
}

const GameplayScreen: React.FC<GameplayScreenProps> = ({ onExit }) => {
  const {
    currentLevel,
    gameState,
    selectEmoji,
    deselectEmoji,
    attemptCombination,
    useHint,
    resetLevel,
    loadLevel,
    getAvailableEmojis,
    clearSelection,
    getEmojiById,
    getLevelsByPack,
    playerProgress,
  } = useGame();

  const availableEmojis = getAvailableEmojis();
  const maxIngredients = currentLevel?.maxIngredients || 3;

  const [message, setMessage] = useState('');
  const [isCombining, setIsCombining] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [levelCompleteData, setLevelCompleteData] = useState<LevelCompleteData | null>(null);
  const [showIngredientInfo, setShowIngredientInfo] = useState(false);
  const hasShownCompletion = React.useRef(false);

  useEffect(() => {
    hasShownCompletion.current = false;
    if (currentLevel && currentLevel.maxIngredients > 3) {
      setShowIngredientInfo(true);
      setTimeout(() => setShowIngredientInfo(false), 5000);
    }
  }, [currentLevel?.id]);

  useEffect(() => {
    if (Boolean(gameState.isComplete) && currentLevel && !hasShownCompletion.current) {
      hasShownCompletion.current = true;
      
      const baseScore = currentLevel.baseScore || 100;
      const attemptPenalty = Math.min(gameState.attempts * 10, 100);
      const hintPenalty = gameState.usedHints * 20;
      const complexityBonus = currentLevel.maxIngredients > 3 ? 50 : 0;
      const finalScore = Math.max(50, baseScore - attemptPenalty - hintPenalty + complexityBonus);
      
      let stars = 3;
      if (gameState.attempts > 8) stars = 2;
      if (gameState.attempts > 15 || gameState.usedHints > 2) stars = 1;
      if (currentLevel.maxIngredients >= 4 && gameState.attempts <= 5) stars = 3;
      
      const completeData: LevelCompleteData = {
        levelId: currentLevel.id,
        levelName: `Level ${currentLevel.order}`,
        score: finalScore,
        stars: stars,
        attempts: gameState.attempts,
        hintsUsed: gameState.usedHints,
        newCombinations: gameState.discoveredCombinations.length,
        complexity: currentLevel.maxIngredients >= 4 ? 'Complex' : 'Normal'
      };
      
      setLevelCompleteData(completeData);
      setShowLevelComplete(true);
    }
  }, [gameState.isComplete, currentLevel, gameState.attempts, gameState.usedHints, gameState.discoveredCombinations]);

  const handleExitToLevelSelect = () => {
    if (onExit) onExit();
  };

  const handleNextLevel = () => {
    if (!currentLevel) return;
    
    const levels = getLevelsByPack(currentLevel.packId);
    const currentIndex = levels.findIndex(level => level.id === currentLevel.id);
    
    if (currentIndex < levels.length - 1) {
      const nextLevel = levels[currentIndex + 1];
      
      setTimeout(() => {
        if (nextLevel.isLocked) {
          const canUnlock = !nextLevel.dependencies || 
            nextLevel.dependencies.every(depId => 
              playerProgress.completedLevels[depId]
            );
          
          if (canUnlock) {
            loadLevel(nextLevel.id);
            setShowLevelComplete(false);
            hasShownCompletion.current = false;
          } else {
            Alert.alert('Level Locked', 'Complete previous levels first!', [{ text: 'OK', onPress: handleExitToLevelSelect }]);
          }
        } else {
          loadLevel(nextLevel.id);
          setShowLevelComplete(false);
          hasShownCompletion.current = false;
        }
      }, 100);
    } else {
      handleExitToLevelSelect();
    }
  };

  const handleCombine = async () => {
    if (gameState.selectedEmojiIds.length < 2) {
      setMessage('Select at least 2 emojis to combine!');
      setTimeout(() => setMessage(''), 2000);
      return;
    }

    if (isCombining) return;
    
    setIsCombining(true);
    const result = attemptCombination();
    
    if (result.success && result.resultEmoji) {
      const emojiName = result.resultEmoji.name || 'item';
      const emojiSymbol = result.resultEmoji.symbol || '✨';
      
      if (result.combination && result.combination.description) {
        if (gameState.selectedEmojiIds.length >= 4) {
          setMessage(`🎊 ${result.combination.description}! Created ${emojiSymbol} ${emojiName} with ${gameState.selectedEmojiIds.length} ingredients!`);
        } else {
          setMessage(`🎉 ${result.combination.description}! Created ${emojiSymbol} ${emojiName}`);
        }
      } else {
        if (gameState.selectedEmojiIds.length >= 4) {
          setMessage(`🎊 Amazing! Created ${emojiSymbol} ${emojiName} with ${gameState.selectedEmojiIds.length} ingredients!`);
        } else {
          setMessage(`🎉 Created ${emojiSymbol} ${emojiName}!`);
        }
      }
      
      if (result.isTargetReached) {
        setTimeout(() => {
          setMessage('🎯 Target reached! Level complete!');
        }, 1000);
      }
    } else {
      if (gameState.selectedEmojiIds.length < 2) {
        setMessage('❌ Need at least 2 emojis to combine!');
      } else if (gameState.selectedEmojiIds.length > maxIngredients) {
        setMessage(`❌ Too many emojis! Max is ${maxIngredients} for this level.`);
      } else {
        setMessage('❌ Invalid combination! Try different emojis.');
      }
    }
    
    setTimeout(() => {
      setMessage('');
      setIsCombining(false);
    }, 2000);
  };

  const handleHint = async () => {
    const hint = await useHint();
    if (hint.type === 'ingredient' && hint.data?.emoji) {
      setMessage(`💡 Hint: You need ${hint.data.emoji.symbol}`);
    } else if (hint.type === 'combination') {
      const needed = hint.data?.count || 2;
      setMessage(`💡 Hint: Try combining ${needed} ingredients`);
    } else if (hint.type === 'complexity') {
      const minIngredients = hint.data?.min || 2;
      const maxIngredients = hint.data?.max || 3;
      setMessage(`💡 Hint: Combination needs ${minIngredients}-${maxIngredients} ingredients`);
    } else {
      setMessage('No hints available or no valid hint found');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleClearSelection = () => {
    clearSelection();
    setMessage('Selection cleared');
    setTimeout(() => setMessage(''), 1500);
  };

  const targetEmoji = currentLevel ? getEmojiById(currentLevel.targetEmojiId) : null;
  const targetSymbol = targetEmoji?.symbol || '🎯';
  const targetName = targetEmoji?.name || currentLevel?.targetEmojiId || 'Target';

  const attempts = Number(gameState.attempts) || 0;
  const usedHints = Number(gameState.usedHints) || 0;
  const maxHints = currentLevel ? Number(currentLevel.maxHints) || 0 : 0;
  const remainingHints = Math.max(0, maxHints - usedHints);

  const getDifficultyIndicator = () => {
    if (!currentLevel) return 'Normal';
    if (currentLevel.maxIngredients >= 5) return 'Master';
    if (currentLevel.maxIngredients >= 4) return 'Expert';
    if (currentLevel.maxIngredients >= 3) return 'Hard';
    return attempts < 3 ? 'Easy' : attempts < 6 ? 'Medium' : 'Hard';
  };

  if (!currentLevel) {
    return (
      <View style={styles.noLevelContainer}>
        <Text style={styles.noLevelText}>No level loaded</Text>
        <TouchableOpacity style={styles.loadLevelButton} onPress={onExit}>
          <Text style={styles.loadLevelButtonText}>Select a Level</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <LevelCompleteModal
        visible={showLevelComplete}
        data={levelCompleteData}
        onNextLevel={handleNextLevel}
        onLevelSelect={handleExitToLevelSelect}
      />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleExitToLevelSelect} style={styles.exitButton}>
            <Text style={styles.exitButtonText}>←</Text>
            <Text style={styles.exitButtonLabel}>Exit</Text>
          </TouchableOpacity>
          
          <View style={styles.headerCenter}>
            <View style={styles.levelInfoRow}>
              <Text style={styles.levelPackIcon}>
                {currentLevel.packId === 'beginner' ? '🎮' : 
                 currentLevel.packId === 'fantasy' ? '✨' : 
                 currentLevel.packId === 'cosmic' ? '🌌' : '🚀'}
              </Text>
              <Text style={styles.levelText}>Level {currentLevel.order}</Text>
              <View style={[styles.difficultyBadge, { backgroundColor: currentLevel.maxIngredients >= 4 ? '#FF9800' : '#4CAF50' }]}>
                <Text style={styles.difficultyBadgeText}>
                  {currentLevel.maxIngredients <= 2 ? 'Easy' : 
                   currentLevel.maxIngredients === 3 ? 'Normal' : 
                   currentLevel.maxIngredients === 4 ? 'Hard' : 'Expert'}
                </Text>
              </View>
            </View>
            
            <View style={styles.targetSection}>
              <View style={styles.targetDisplay}>
                <View style={styles.targetEmojiCircle}>
                  <Text style={styles.targetEmoji}>{targetSymbol}</Text>
                </View>
                <View style={styles.targetInfo}>
                  <Text style={styles.targetName}>{targetName}</Text>
                  <Text style={styles.targetDescription}>
                    {targetEmoji?.category === 'elements' ? 'Element' :
                     targetEmoji?.category === 'animals' ? 'Creature' :
                     targetEmoji?.category === 'food' ? 'Food' :
                     targetEmoji?.category === 'fantasy' ? 'Fantasy Item' :
                     targetEmoji?.category === 'technology' ? 'Technology' :
                     targetEmoji?.category === 'cosmic' ? 'Cosmic Object' : 'Item'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          
          <TouchableOpacity onPress={resetLevel} style={styles.restartButton}>
            <Text style={styles.restartButtonText}>↺</Text>
            <Text style={styles.restartButtonLabel}>Restart</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { 
              width: `${Math.min(100, (attempts / 20) * 100)}%`,
              backgroundColor: currentLevel.maxIngredients >= 4 ? '#FF9800' : '#4CAF50'
            }]} />
          </View>
          <Text style={styles.progressText}>
            Difficulty: {getDifficultyIndicator()}
            {currentLevel.maxIngredients > 3 && ` (${currentLevel.maxIngredients} ingredients max)`}
          </Text>
        </View>

        {message ? (
          <View style={styles.messageContainer}>
            <Text style={styles.messageText}>{message}</Text>
          </View>
        ) : showIngredientInfo ? (
          <View style={styles.ingredientInfoContainer}>
            <Text style={styles.ingredientInfoText}>⚡ Complex Level! Can combine up to {maxIngredients} emojis</Text>
            <TouchableOpacity onPress={() => setShowIngredientInfo(false)} style={styles.closeInfoButton}>
              <Text style={styles.closeInfoText}>✕</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.instructionContainer}>
            <Text style={styles.instructionText}>
              {currentLevel.maxIngredients > 3 
                ? `Select 2-${maxIngredients} emojis from the bank and tap "Combine!"`
                : 'Select 2-3 emojis from the bank and tap "Combine!"'}
            </Text>
          </View>
        )}

        <View style={styles.selectedContainer}>
          <View style={styles.selectedHeader}>
            <View style={styles.selectedTitleContainer}>
              <Text style={styles.sectionTitle}>Selected Emojis ({gameState.selectedEmojiIds.length}/{maxIngredients})</Text>
              {maxIngredients > 3 && <Text style={styles.complexBadge}>Complex</Text>}
            </View>
            {gameState.selectedEmojiIds.length > 0 && (
              <TouchableOpacity onPress={handleClearSelection} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <View style={styles.selectedEmojis}>
            {gameState.selectedEmojiIds.map((emojiId, index) => {
              const emoji = getEmojiById(emojiId);
              return (
                <TouchableOpacity key={`${emojiId}-${index}`} style={styles.selectedEmojiButton} onPress={() => deselectEmoji(emojiId)} activeOpacity={0.7}>
                  <View style={styles.selectedEmojiWrapper}>
                    <Text style={styles.selectedEmoji}>{emoji?.symbol || '❓'}</Text>
                    <Text style={styles.selectedEmojiName} numberOfLines={1}>{emoji?.name || 'Unknown'}</Text>
                    <View style={styles.ingredientNumber}><Text style={styles.ingredientNumberText}>{index + 1}</Text></View>
                    <TouchableOpacity style={styles.removeButton} onPress={() => deselectEmoji(emojiId)}>
                      <Text style={styles.removeButtonText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              );
            })}
            
            {Array.from({ length: Math.max(0, maxIngredients - gameState.selectedEmojiIds.length) }).map((_, index) => (
              <View key={`empty-${index}`} style={styles.emptySlot}>
                <Text style={styles.emptySlotText}>Slot {index + 1}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.combineButton,
            gameState.selectedEmojiIds.length >= 2 && 
            gameState.selectedEmojiIds.length <= maxIngredients && 
            !isCombining && styles.combineButtonActive,
            isCombining && styles.combineButtonDisabled,
            gameState.selectedEmojiIds.length >= 4 && styles.combineButtonComplex,
          ]}
          onPress={handleCombine}
          disabled={gameState.selectedEmojiIds.length < 2 || gameState.selectedEmojiIds.length > maxIngredients || isCombining}
          activeOpacity={0.8}
        >
          {isCombining ? (
            <Text style={styles.combineButtonText}>🔮 Combining...</Text>
          ) : (
            <>
              <Text style={styles.combineButtonIcon}>{gameState.selectedEmojiIds.length >= 4 ? '⚡' : '✨'}</Text>
              <View style={styles.combineButtonContent}>
                <Text style={styles.combineButtonText}>
                  {gameState.selectedEmojiIds.length >= 2 
                    ? `Combine ${gameState.selectedEmojiIds.length} Emojis!` 
                    : `Select 2-${maxIngredients} Emojis`}
                </Text>
                {gameState.selectedEmojiIds.length > maxIngredients && (
                  <Text style={styles.combineButtonWarning}>(Max {maxIngredients} for this level)</Text>
                )}
              </View>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.bankContainer}>
          <View style={styles.bankHeader}>
            <Text style={styles.sectionTitle}>Emoji Bank ({availableEmojis.length})</Text>
            <Text style={styles.bankSubtitle}>Tap to select (max {maxIngredients}), tap selected to deselect</Text>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.emojiScrollContent}>
            <View style={styles.emojiBank}>
              {availableEmojis.map((emoji) => {
                const isSelected = gameState.selectedEmojiIds.includes(emoji.id);
                const isDisabled = gameState.selectedEmojiIds.length >= maxIngredients && !isSelected;
                
                return (
                  <TouchableOpacity
                    key={emoji.id}
                    style={[
                      styles.emojiButton,
                      isSelected && styles.emojiButtonSelected,
                      isDisabled && styles.emojiButtonDisabled,
                    ]}
                    onPress={() => isSelected ? deselectEmoji(emoji.id) : selectEmoji(emoji.id)}
                    disabled={isDisabled}
                    activeOpacity={0.6}
                  >
                    <Text style={[styles.emoji, isDisabled && styles.emojiDisabled]}>{emoji.symbol}</Text>
                    <Text style={[styles.emojiName, isDisabled && styles.emojiNameDisabled]} numberOfLines={1}>
                      {emoji.name}
                    </Text>
                    {isSelected && (
                      <View style={styles.selectedBadge}>
                        <Text style={styles.selectedBadgeText}>✓</Text>
                      </View>
                    )}
                    {isDisabled && (
                      <View style={styles.maxReachedBadge}>
                        <Text style={styles.maxReachedText}>MAX</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>

        <TouchableOpacity onPress={handleHint} style={[styles.hintButton, remainingHints <= 0 && styles.hintButtonDisabled]} disabled={remainingHints <= 0}>
          <Text style={styles.hintIcon}>💡</Text>
          <Text style={styles.hintButtonText}>
            {remainingHints <= 0 ? 'No Hints Left' : `Use Hint (${remainingHints} left)`}
          </Text>
        </TouchableOpacity>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>🎯</Text>
            <View>
              <Text style={styles.statLabel}>Attempts</Text>
              <Text style={styles.statValue}>{attempts}</Text>
            </View>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>🧩</Text>
            <View>
              <Text style={styles.statLabel}>Complexity</Text>
              <Text style={styles.statValue}>
                {maxIngredients <= 2 ? 'Simple' : maxIngredients === 3 ? 'Normal' : maxIngredients === 4 ? 'Complex' : 'Master'}
              </Text>
            </View>
          </View>
          
          <View style={styles.statDivider} />
          
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>🔍</Text>
            <View>
              <Text style={styles.statLabel}>Discovered</Text>
              <Text style={styles.statValue}>{gameState.discoveredCombinations.length}</Text>
            </View>
          </View>
        </View>

        {currentLevel.order === 1 && gameState.attempts === 0 && (
          <View style={styles.tutorialContainer}>
            <Text style={styles.tutorialTitle}>🎓 How to Play</Text>
            <Text style={styles.tutorialText}>
              1. Select 2-{maxIngredients} emojis from the bank{'\n'}
              2. Tap "Combine!" to create new emojis{'\n'}
              3. Reach the target emoji to complete the level{'\n'}
              {maxIngredients > 3 && '4. Complex levels allow more ingredients!'}
            </Text>
          </View>
        )}
        
        {currentLevel.maxIngredients > 3 && (
          <View style={styles.complexityGuide}>
            <Text style={styles.complexityGuideTitle}>⚡ Advanced Tips</Text>
            <Text style={styles.complexityGuideText}>
              • Try combining 4-5 ingredients for advanced items{'\n'}
              • Some recipes require specific ingredient order{'\n'}
              • Look for patterns in the emoji categories{'\n'}
              • Complex combinations yield higher scores!
            </Text>
          </View>
        )}
        
        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8f9fa' },
  scrollView: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 20 },
  noLevelContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa', paddingHorizontal: 20 },
  noLevelText: { fontSize: 18, color: '#666', textAlign: 'center', marginBottom: 20 },
  loadLevelButton: { backgroundColor: '#4A6FFF', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  loadLevelButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e9ecef', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  exitButton: { alignItems: 'center', padding: 8, minWidth: 50, backgroundColor: '#f8f9fa', borderRadius: 8, borderWidth: 1, borderColor: '#e9ecef' },
  exitButtonText: { fontSize: 20, color: '#4A6FFF', fontWeight: 'bold' },
  exitButtonLabel: { fontSize: 10, color: '#666', marginTop: 2 },
  restartButton: { alignItems: 'center', padding: 8, minWidth: 50, backgroundColor: '#f8f9fa', borderRadius: 8, borderWidth: 1, borderColor: '#e9ecef' },
  restartButtonText: { fontSize: 20, color: '#4A6FFF', fontWeight: 'bold' },
  restartButtonLabel: { fontSize: 10, color: '#666', marginTop: 2 },
  headerCenter: { flex: 1, alignItems: 'center', marginHorizontal: 12 },
  levelInfoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 8, gap: 8 },
  levelPackIcon: { fontSize: 18 },
  levelText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  difficultyBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12, minWidth: 60, alignItems: 'center' },
  difficultyBadgeText: { fontSize: 11, color: 'white', fontWeight: 'bold' },
  targetSection: { width: '100%', backgroundColor: '#e8f4ff', borderRadius: 12, padding: 12, borderWidth: 2, borderColor: '#4A6FFF', shadowColor: '#4A6FFF', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  targetLabelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  targetIcon: { fontSize: 16, marginRight: 6 },
  targetLabel: { fontSize: 14, fontWeight: 'bold', color: '#4A6FFF', textAlign: 'center' },
  targetDisplay: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  targetEmojiCircle: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#4A6FFF', justifyContent: 'center', alignItems: 'center', marginRight: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 2 },
  targetEmoji: { fontSize: 28, color: 'white' },
  targetInfo: { flex: 1 },
  targetName: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 2 },
  targetDescription: { fontSize: 12, color: '#666', fontStyle: 'italic' },
  targetInstruction: { fontSize: 12, color: '#4A6FFF', textAlign: 'center', fontWeight: '500', fontStyle: 'italic', paddingTop: 4, borderTopWidth: 1, borderTopColor: 'rgba(74, 111, 255, 0.2)' },
  progressContainer: { paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e9ecef' },
  progressBar: { height: 6, backgroundColor: '#e9ecef', borderRadius: 3, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: '100%', backgroundColor: '#4A6FFF', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#666', textAlign: 'center' },
  messageContainer: { backgroundColor: '#e8f4ff', marginHorizontal: 16, marginVertical: 12, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#4A6FFF' },
  messageText: { fontSize: 15, color: '#333', textAlign: 'center', fontWeight: '500' },
  instructionContainer: { backgroundColor: '#f0f7ff', marginHorizontal: 16, marginVertical: 12, padding: 14, borderRadius: 12 },
  instructionText: { fontSize: 14, color: '#666', textAlign: 'center', fontStyle: 'italic' },
  selectedContainer: { backgroundColor: '#fff', marginHorizontal: 16, marginVertical: 8, padding: 16, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  selectedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  clearButton: { backgroundColor: '#ff6b6b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  clearButtonText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  selectedEmojis: { flexDirection: 'row', justifyContent: 'space-between' },
  selectedEmojiButton: { flex: 1, marginHorizontal: 4 },
  selectedEmojiWrapper: { backgroundColor: '#f8f9fa', borderRadius: 12, padding: 12, alignItems: 'center', borderWidth: 2, borderColor: '#e9ecef', position: 'relative' },
  selectedEmoji: { fontSize: 36, marginBottom: 6 },
  selectedEmojiName: { fontSize: 11, color: '#666', textAlign: 'center', maxWidth: 70 },
  removeButton: { position: 'absolute', top: -6, right: -6, backgroundColor: '#ff6b6b', width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  removeButtonText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  emptySlot: { flex: 1, marginHorizontal: 4, backgroundColor: '#f8f9fa', borderRadius: 12, padding: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#e9ecef', borderStyle: 'dashed' },
  emptySlotText: { fontSize: 12, color: '#999', fontStyle: 'italic' },
  combineButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ddd', marginHorizontal: 16, marginVertical: 12, paddingVertical: 16, borderRadius: 16, minHeight: 60 },
  combineButtonActive: { backgroundColor: '#4A6FFF' },
  combineButtonDisabled: { backgroundColor: '#a0a0a0', opacity: 0.7 },
  combineButtonComplex: { backgroundColor: '#FF9800' },
  combineButtonIcon: { fontSize: 20, marginRight: 8, color: '#fff' },
  combineButtonText: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  combineButtonContent: { alignItems: 'center' },
  combineButtonWarning: { color: '#FFD700', fontSize: 12, marginTop: 2 },
  bankContainer: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, padding: 16, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  bankHeader: { marginBottom: 12 },
  bankSubtitle: { fontSize: 12, color: '#666', marginTop: 4 },
  emojiScrollContent: { paddingRight: 8 },
  emojiBank: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', minWidth: width - 32 },
  emojiButton: { width: 70, height: 80, justifyContent: 'center', alignItems: 'center', margin: 6, backgroundColor: '#f8f9fa', borderRadius: 12, borderWidth: 2, borderColor: '#e9ecef', position: 'relative' },
  emojiButtonSelected: { backgroundColor: '#d0e0ff', borderColor: '#4A6FFF', transform: [{ scale: 1.05 }] },
  emoji: { fontSize: 32, marginBottom: 4 },
  emojiName: { fontSize: 10, color: '#666', textAlign: 'center', maxWidth: 60 },
  selectedBadge: { position: 'absolute', top: -6, right: -6, backgroundColor: '#4A6FFF', width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
  selectedBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  hintButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD700', marginHorizontal: 16, marginBottom: 12, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 16, minHeight: 50 },
  hintButtonDisabled: { backgroundColor: '#e0e0e0' },
  hintIcon: { fontSize: 20, marginRight: 8 },
  hintButtonText: { fontSize: 16, fontWeight: '600', color: '#333' },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, paddingVertical: 16, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  statItem: { flexDirection: 'row', alignItems: 'center' },
  statIcon: { fontSize: 20, marginRight: 8 },
  statLabel: { fontSize: 11, color: '#666', marginBottom: 2 },
  statValue: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  statDivider: { width: 1, height: 30, backgroundColor: '#e9ecef' },
  tutorialContainer: { backgroundColor: '#fff8e1', marginHorizontal: 16, marginBottom: 12, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#ffd54f' },
  tutorialTitle: { fontSize: 15, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  tutorialText: { fontSize: 13, color: '#666', lineHeight: 18 },
  bottomPadding: { height: 20 },
  ingredientInfoContainer: { backgroundColor: '#FF9800', borderRadius: 10, padding: 12, marginHorizontal: 16, marginVertical: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ingredientInfoText: { color: 'white', fontWeight: '600', fontSize: 14, flex: 1 },
  closeInfoButton: { padding: 4 },
  closeInfoText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  selectedTitleContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  complexBadge: { backgroundColor: '#FF9800', color: 'white', fontSize: 12, fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  ingredientNumber: { position: 'absolute', top: -5, right: -5, backgroundColor: '#4CAF50', width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  ingredientNumberText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  emojiButtonDisabled: { opacity: 0.5 },
  emojiDisabled: { opacity: 0.5 },
  emojiNameDisabled: { color: '#999' },
  maxReachedBadge: { position: 'absolute', top: 5, right: 5, backgroundColor: '#FF5252', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  maxReachedText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  complexityGuide: { backgroundColor: 'rgba(255, 152, 0, 0.1)', borderLeftWidth: 4, borderLeftColor: '#FF9800', padding: 12, marginHorizontal: 16, marginTop: 12, borderRadius: 8 },
  complexityGuideTitle: { fontSize: 16, fontWeight: 'bold', color: '#FF9800', marginBottom: 8 },
  complexityGuideText: { fontSize: 14, color: '#666', lineHeight: 20 }
});

export default GameplayScreen;