// src/screens/HelpScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface HelpScreenProps {
  onClose?: () => void;
}

export default function HelpScreen({ onClose }: HelpScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>How to Play</Text>
        <View style={styles.headerSpacer} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>How to Play EvoMoji</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Goal</Text>
          <Text style={styles.text}>
            Create the target emoji at the top by combining emojis from the bank below.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔄 Basic Combination</Text>
          <View style={styles.example}>
            <View style={styles.combinationRow}>
              <Text style={styles.emojiLarge}>🔥</Text>
              <Text style={styles.plus}>+</Text>
              <Text style={styles.emojiLarge}>💧</Text>
              <Text style={styles.arrow}>→</Text>
              <Text style={styles.emojiLarge}>🌈</Text>
            </View>
          </View>
          <Text style={styles.text}>
            1. Select emojis from the bank{'\n'}
            2. Tap "Combine"{'\n'}
            3. Get your new emoji!
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📈 Multi-Step Evolution</Text>
          <View style={styles.example}>
            <View style={styles.step}>
              <View style={styles.combinationRow}>
                <Text style={styles.emojiLarge}>💧</Text>
                <Text style={styles.plus}>+</Text>
                <Text style={styles.emojiLarge}>🌱</Text>
                <Text style={styles.arrow}>→</Text>
                <Text style={styles.emojiLarge}>🌿</Text>
              </View>
              <Text style={styles.stepLabel}>Step 1</Text>
            </View>
            <View style={styles.step}>
              <View style={styles.combinationRow}>
                <Text style={styles.emojiLarge}>🌿</Text>
                <Text style={styles.plus}>+</Text>
                <Text style={styles.emojiLarge}>☀️</Text>
                <Text style={styles.arrow}>→</Text>
                <Text style={styles.emojiLarge}>🌳</Text>
              </View>
              <Text style={styles.stepLabel}>Step 2</Text>
            </View>
          </View>
          <Text style={styles.text}>
            Some targets require multiple combinations. Create intermediate emojis first, then combine them to reach the final target.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💡 Hints</Text>
          <View style={styles.hintExample}>
            <Text style={styles.hintIcon}>💡</Text>
            <View style={styles.hintTextContainer}>
              <Text style={styles.hintText}>You need 🔥 for this combination</Text>
              <Text style={styles.hintSubtext}>Hints show you what emojis to use</Text>
            </View>
          </View>
          <Text style={styles.text}>
            • Tap the lightbulb button for hints{'\n'}
            • Limited hints per level{'\n'}
            • Use them wisely when stuck
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⭐ Scoring</Text>
          <View style={styles.scoringRow}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.star}>★</Text>
            <Text style={styles.star}>★</Text>
            <View style={styles.scoringText}>
              <Text style={styles.scoringTitle}>3 Stars</Text>
              <Text style={styles.scoringDesc}>Perfect! Solved in few attempts</Text>
            </View>
          </View>
          <View style={styles.scoringRow}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.star}>★</Text>
            <Text style={[styles.star, styles.starEmpty]}>★</Text>
            <View style={styles.scoringText}>
              <Text style={styles.scoringTitle}>2 Stars</Text>
              <Text style={styles.scoringDesc}>Good job! Used some hints</Text>
            </View>
          </View>
          <View style={styles.scoringRow}>
            <Text style={styles.star}>★</Text>
            <Text style={[styles.star, styles.starEmpty]}>★</Text>
            <Text style={[styles.star, styles.starEmpty]}>★</Text>
            <View style={styles.scoringText}>
              <Text style={styles.scoringTitle}>1 Star</Text>
              <Text style={styles.scoringDesc}>Completed with many attempts</Text>
            </View>
          </View>
          <Text style={styles.text}>
            Earn stars to unlock new emoji packs!
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎮 Controls</Text>
          <View style={styles.controlItem}>
            <Text style={styles.controlIcon}>🎯</Text>
            <Text style={styles.controlText}>Target - The emoji you need to create</Text>
          </View>
          <View style={styles.controlItem}>
            <Text style={styles.controlIcon}>🧪</Text>
            <Text style={styles.controlText}>Selected Area - Shows emojis ready to combine</Text>
          </View>
          <View style={styles.controlItem}>
            <Text style={styles.controlIcon}>📦</Text>
            <Text style={styles.controlText}>Emoji Bank - Available emojis for current level</Text>
          </View>
          <View style={styles.controlItem}>
            <Text style={styles.controlIcon}>💡</Text>
            <Text style={styles.controlText}>Hint Button - Get help when stuck (limited)</Text>
          </View>
          <View style={styles.controlItem}>
            <Text style={styles.controlIcon}>↻</Text>
            <Text style={styles.controlText}>Reset Button - Clear selections and start over</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💪 Tips & Strategies</Text>
          <Text style={styles.text}>
            • Experiment with different combinations{'\n'}
            • Try reversing the order of emojis{'\n'}
            • Some emojis can be combined multiple times{'\n'}
            • Pay attention to emoji categories (elements, animals, food){'\n'}
            • Take breaks if stuck - solutions often come when you relax!
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Have fun experimenting! 🎉</Text>
          <Text style={styles.footerSubtext}>The more you play, the more combinations you'll discover!</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  
  closeButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  closeIcon: {
    fontSize: 24,
    color: '#666',
  },
  
  headerSpacer: {
    width: 40,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A6FFF',
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
  },
  example: {
    alignItems: 'center',
    marginVertical: 15,
  },
  combinationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  step: {
    alignItems: 'center',
    marginVertical: 10,
  },
  stepLabel: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
    fontStyle: 'italic',
  },
  emojiLarge: {
    fontSize: 40,
    marginHorizontal: 5,
  },
  plus: {
    fontSize: 24,
    marginHorizontal: 10,
    color: '#999',
  },
  arrow: {
    fontSize: 24,
    marginHorizontal: 10,
    color: '#4A6FFF',
    fontWeight: 'bold',
  },
  hintExample: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff9e6',
    padding: 15,
    borderRadius: 8,
    marginVertical: 15,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  hintIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  hintTextContainer: {
    flex: 1,
  },
  hintText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  hintSubtext: {
    fontSize: 14,
    color: '#666',
  },
  scoringRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  star: {
    fontSize: 24,
    color: '#FFD700',
    marginRight: 5,
  },
  starEmpty: {
    color: '#ddd',
  },
  scoringText: {
    marginLeft: 15,
    flex: 1,
  },
  scoringTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  scoringDesc: {
    fontSize: 14,
    color: '#666',
  },
  controlItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  controlIcon: {
    fontSize: 24,
    marginRight: 15,
    width: 40,
  },
  controlText: {
    fontSize: 15,
    color: '#555',
    flex: 1,
  },
  footer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  footerText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#4A6FFF',
    marginBottom: 8,
  },
  footerSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});