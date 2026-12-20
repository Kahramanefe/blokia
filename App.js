import React, { useState, useEffect } from 'react';
import LoginScreen from './src/screens/LoginScreen';
import GameScreen from './src/screens/GameScreen';
import { loadLeaderboard, saveLeaderboard } from './src/utils/storage';

export default function App() {
  const [playerName, setPlayerName] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    loadLeaderboard().then(setLeaderboard);
  }, []);

  const recordScore = (name, newScore) => {
    if (!name || newScore <= 0) return;
    setLeaderboard((prev) => {
      const updated = [...prev];
      const idx = updated.findIndex(
        (item) => item.username.toLowerCase() === name.toLowerCase()
      );
      if (idx !== -1) {
        if (newScore > updated[idx].score) {
          updated[idx] = { username: name, score: newScore, updatedAt: Date.now() };
        }
      } else {
        updated.push({ username: name, score: newScore, updatedAt: Date.now() });
      }
      updated.sort((a, b) => b.score - a.score);
      saveLeaderboard(updated);
      return updated;
    });
  };

  if (!playerName) {
    return (
      <LoginScreen
        leaderboard={leaderboard}
        onLogin={(name) => setPlayerName(name)}
      />
    );
  }

  return (
    <GameScreen
      playerName={playerName}
      leaderboard={leaderboard}
      onRecordScore={recordScore}
      onSwitchPlayer={() => setPlayerName(null)}
    />
  );
}