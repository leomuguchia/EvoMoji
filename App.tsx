// App.tsx
import React from 'react';
import { View } from 'react-native';
import { ErrorBoundary } from './components/ErrorBoundary';
import PlayScreen from './screens/play';
import { GameProvider } from './src/context/GameContext';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <ErrorBoundary>
      <GameProvider>
      <View style={{ flex: 1 }}>
        <StatusBar style="auto" />
        <PlayScreen />
      </View>
      </GameProvider>
    </ErrorBoundary>
  );
}
