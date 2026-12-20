import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ImageBackground,
  Image,
  Alert,
} from 'react-native';
import LeaderboardList from '../components/LeaderboardList';

export default function LoginScreen({ leaderboard, onLogin }) {
  const [usernameInput, setUsernameInput] = useState('');

  const handleLogin = () => {
    const trimmed = usernameInput.trim();
    if (!trimmed) {
      Alert.alert('Uyarı', 'Lütfen bir kullanıcı adı girin.');
      return;
    }
    onLogin(trimmed);
  };

  return (
    <ImageBackground
      source={require('../../assets/icon.png')}
      style={styles.loginBg}
      resizeMode="cover"
      blurRadius={6}
    >
      <View style={styles.loginOverlay}>
        <SafeAreaView style={styles.loginContainer}>
          <View style={styles.loginCard}>
            <Image
              source={require('../../assets/icon.png')}
              style={styles.loginLogo}
            />

            <View style={styles.titleWrapper}>
              <Text style={styles.balloonTitleShadow}>BLOKİA</Text>
              <Text style={styles.balloonTitle}>BLOKİA</Text>
            </View>

            <Text style={styles.loginSubtitle}>
              Kullanıcı adını gir ve en yüksek skoru kap!
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Kullanıcı adın..."
              placeholderTextColor="#94A3B8"
              value={usernameInput}
              onChangeText={setUsernameInput}
              maxLength={16}
              autoCapitalize="words"
              onSubmitEditing={handleLogin}
            />

            <TouchableOpacity style={styles.startBtn} onPress={handleLogin}>
              <Text style={styles.startBtnText}>Başla</Text>
            </TouchableOpacity>

            <View style={styles.divider} />
            <Text style={styles.boardTitle}>🏆 En İyi 5 Oyuncu</Text>
            <LeaderboardList list={leaderboard} currentPlayer={null} />
          </View>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  loginBg: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  loginOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
  },
  loginContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  loginCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: 'rgba(30, 41, 59, 0.90)',
    borderRadius: 20,
    padding: 24,
    borderWidth: 2,
    borderColor: '#FF9F1C',
    alignItems: 'center',
  },
  loginLogo: {
    width: 84,
    height: 84,
    borderRadius: 20,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#FFD166',
  },
  titleWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  balloonTitleShadow: {
    fontSize: 44,
    fontWeight: '900',
    color: '#9A3412',
    letterSpacing: 3,
    position: 'absolute',
    top: 4,
    left: 2,
  },
  balloonTitle: {
    fontSize: 44,
    fontWeight: '900',
    color: '#FF9F1C',
    letterSpacing: 3,
    textShadowColor: '#FFEDD5',
    textShadowOffset: { width: -1, height: -2 },
    textShadowRadius: 3,
    transform: [{ scaleY: 1.08 }],
  },
  loginSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    backgroundColor: '#0F172A',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 14,
  },
  startBtn: {
    width: '100%',
    backgroundColor: '#4ECDC4',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  startBtnText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 20,
  },
  boardTitle: {
    color: '#FFE66D',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
});