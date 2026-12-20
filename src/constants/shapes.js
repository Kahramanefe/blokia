import { Dimensions } from 'react-native';

export const STORAGE_KEY = 'blok_oyunu_liderlik_v1';
export const GRID_SIZE = 9;

const { width } = Dimensions.get('window');
export const MAX_BOARD_WIDTH = Math.min(width - 32, 380);
export const CELL_SIZE = Math.floor(MAX_BOARD_WIDTH / GRID_SIZE);

export const TRAY_CELL = 20;
export const DRAG_SCALE = CELL_SIZE / TRAY_CELL;

// Veri Yapısı: Sadece kare ve dikdörtgenler
export const SHAPES = [
  { id: '1x1', w: 1, h: 1, color: '#FF6B6B' },
  { id: '1x2', w: 2, h: 1, color: '#4ECDC4' },
  { id: '2x1', w: 1, h: 2, color: '#4ECDC4' },
  { id: '2x2', w: 2, h: 2, color: '#FFE66D' },
  { id: '1x3', w: 3, h: 1, color: '#38BDF8' },
  { id: '3x1', w: 1, h: 3, color: '#38BDF8' },
  { id: '2x3', w: 3, h: 2, color: '#C084FC' },
  { id: '3x2', w: 2, h: 3, color: '#A8DADC' },
  { id: '3x3', w: 3, h: 3, color: '#FF9F1C' },
];