import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function LeaderboardList({ list, currentPlayer }) {
  if (!list || list.length === 0) {
    return (
      <Text style={styles.emptyBoardText}>
        Henüz kayıtlı skor yok. İlk rekoru sen kır!
      </Text>
    );
  }

  return (
    <View style={styles.leaderboardContainer}>
      {list.slice(0, 5).map((item, index) => {
        const isMe =
          currentPlayer &&
          item.username.toLowerCase() === currentPlayer.toLowerCase();
        return (
          <View
            key={item.username}
            style={[styles.leaderRow, isMe && styles.leaderRowMe]}
          >
            <Text style={styles.leaderRank}>
              {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
            </Text>
            <Text
              style={[styles.leaderName, isMe && { color: '#4ECDC4' }]}
              numberOfLines={1}
            >
              {item.username}
            </Text>
            <Text style={styles.leaderScore}>{item.score}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  leaderboardContainer: {
    width: '100%',
    marginBottom: 8,
  },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 6,
  },
  leaderRowMe: {
    borderWidth: 1,
    borderColor: '#4ECDC4',
  },
  leaderRank: {
    color: '#94A3B8',
    width: 28,
    fontSize: 14,
    fontWeight: 'bold',
  },
  leaderName: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  leaderScore: {
    color: '#FF9F1C',
    fontSize: 15,
    fontWeight: 'bold',
  },
  emptyBoardText: {
    color: '#64748B',
    fontSize: 13,
    fontStyle: 'italic',
    marginBottom: 8,
  },
});