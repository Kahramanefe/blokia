import { Platform } from 'react-native';
import { STORAGE_KEY } from '../constants/shapes';

let AsyncStorage = null;
try {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  AsyncStorage = null;
}

export const loadLeaderboard = async () => {
  try {
    let raw = null;
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } else if (AsyncStorage) {
      raw = await AsyncStorage.getItem(STORAGE_KEY);
    }
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveLeaderboard = async (list) => {
  try {
    const raw = JSON.stringify(list);
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, raw);
    } else if (AsyncStorage) {
      await AsyncStorage.setItem(STORAGE_KEY, raw);
    }
  } catch {
    // Sessizce geç
  }
};