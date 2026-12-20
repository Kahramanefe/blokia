import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import { GRID_SIZE, CELL_SIZE } from '../constants/shapes';
import {
  createEmptyGrid,
  getRandomShapes,
  canPlaceOnGrid,
  hasAnyValidMove,
} from '../utils/gameLogic';
import DraggableShape from '../components/DraggableShape';
import LeaderboardList from '../components/LeaderboardList';

export default function GameScreen({
  playerName,
  leaderboard,
  onRecordScore,
  onSwitchPlayer,
}) {
  const [grid, setGrid] = useState(createEmptyGrid());
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [tray, setTray] = useState(getRandomShapes());
  const [lastBonus, setLastBonus] = useState('');
  const [preview, setPreview] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const boardRef = useRef(null);
  const boardRectRef = useRef(null);
  const lastPreviewKeyRef = useRef('');

  const measureBoard = () => {
    if (!boardRef.current) return;
    if (Platform.OS === 'web' && boardRef.current.getBoundingClientRect) {
      const r = boardRef.current.getBoundingClientRect();
      boardRectRef.current = { x: r.left, y: r.top, width: r.width, height: r.height };
    } else if (boardRef.current.measureInWindow) {
      boardRef.current.measureInWindow((x, y, w, h) => {
        boardRectRef.current = { x, y, width: w, height: h };
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(measureBoard, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleDragMove = (shape, row, col) => {
    const isValid = canPlaceOnGrid(grid, shape, row, col);
    const key = isValid ? `${shape.instanceId}-${row}-${col}` : 'none';

    if (lastPreviewKeyRef.current === key) return;
    lastPreviewKeyRef.current = key;

    if (isValid) {
      setPreview({ row, col, w: shape.w, h: shape.h, color: shape.color });
    } else {
      setPreview(null);
    }
  };

  const handleDragEnd = () => {
    lastPreviewKeyRef.current = 'none';
    setPreview(null);
  };

  const handleDrop = (shape, row, col) => {
    if (!canPlaceOnGrid(grid, shape, row, col)) {
      setCombo(0);
      setLastBonus('');
      return false;
    }

    const newGrid = grid.map((r) => [...r]);
    for (let r = 0; r < shape.h; r++) {
      for (let c = 0; c < shape.w; c++) {
        newGrid[row + r][col + c] = shape.color;
      }
    }

    const fullRows = [];
    const fullCols = [];

    for (let r = 0; r < GRID_SIZE; r++) {
      if (newGrid[r].every((cell) => cell !== null)) fullRows.push(r);
    }
    for (let c = 0; c < GRID_SIZE; c++) {
      let colFull = true;
      for (let r = 0; r < GRID_SIZE; r++) {
        if (newGrid[r][c] === null) {
          colFull = false;
          break;
        }
      }
      if (colFull) fullCols.push(c);
    }

    fullRows.forEach((r) => newGrid[r].fill(null));
    fullCols.forEach((c) => {
      for (let r = 0; r < GRID_SIZE; r++) newGrid[r][c] = null;
    });

    const nextCombo = combo + 1;
    const comboMultiplier = 1 + (nextCombo - 1) * 0.5;
    const placementPoints = Math.round(shape.w * shape.h * 10 * comboMultiplier);

    const totalLinesCleared = fullRows.length + fullCols.length;
    let clearPoints = 0;
    if (totalLinesCleared > 0) {
      clearPoints = Math.round(totalLinesCleared * GRID_SIZE * 20 * comboMultiplier);
      setLastBonus(
        `${fullRows.length > 0 ? `${fullRows.length} Satır ` : ''}${
          fullCols.length > 0 ? `${fullCols.length} Sütun ` : ''
        }Silindi! +${clearPoints}`
      );
    } else {
      setLastBonus(`+${placementPoints}`);
    }

    let earned = placementPoints + clearPoints;
    if (newGrid.every((r) => r.every((cell) => cell !== null))) {
      earned += 500;
      Alert.alert(
        'Tebrikler!',
        `9x9 Tahta tamamen doldu!\nTam Puan Bonusu: +500\nToplam Skor: ${score + earned}`
      );
    }

    const updatedScore = score + earned;
    const remaining = tray.filter((item) => item.instanceId !== shape.instanceId);
    const nextTray = remaining.length === 0 ? getRandomShapes() : remaining;

    setGrid(newGrid);
    setScore(updatedScore);
    setCombo(nextCombo);
    setTray(nextTray);

    onRecordScore(playerName, updatedScore);

    if (!hasAnyValidMove(newGrid, nextTray)) {
      setGameOver(true);
    }

    return true;
  };

  const resetGame = () => {
    setGrid(createEmptyGrid());
    setScore(0);
    setCombo(0);
    setLastBonus('');
    setPreview(null);
    lastPreviewKeyRef.current = 'none';
    setGameOver(false);
    setTray(getRandomShapes());
  };

  const filledCount = grid.flat().filter((c) => c !== null).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.playerBar}>
        <Text style={styles.playerText}>
          Oyuncu: <Text style={{ color: '#4ECDC4' }}>{playerName}</Text>
        </Text>
        <TouchableOpacity
          style={styles.switchBtn}
          onPress={() => {
            onRecordScore(playerName, score);
            onSwitchPlayer();
          }}
        >
          <Text style={styles.switchBtnText}>Çıkış / Sıralama</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>SKOR</Text>
          <Text style={styles.statValue}>{score}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>KOMBO</Text>
          <Text style={[styles.statValue, { color: '#FF9F1C' }]}>
            x{combo > 0 ? (1 + (combo - 1) * 0.5).toFixed(1) : '1.0'}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>DOLULUK</Text>
          <Text style={styles.statValue}>{filledCount}/81</Text>
        </View>
      </View>

      <Text style={styles.bonusText}>{lastBonus || ' '}</Text>

      <View
        ref={boardRef}
        collapsable={false}
        onLayout={measureBoard}
        style={styles.board}
      >
        {grid.map((rowArr, r) => (
          <View key={r} style={styles.row}>
            {rowArr.map((cellColor, c) => {
              const isPreviewCell =
                preview &&
                r >= preview.row &&
                r < preview.row + preview.h &&
                c >= preview.col &&
                c < preview.col + preview.w;

              return (
                <View
                  key={`${r}-${c}`}
                  style={[
                    styles.cell,
                    cellColor && { backgroundColor: cellColor },
                    isPreviewCell && {
                      backgroundColor: preview.color,
                      opacity: 0.4,
                      borderWidth: 1,
                      borderColor: '#FFFFFF',
                    },
                  ]}
                />
              );
            })}
          </View>
        ))}
      </View>

      <View style={styles.tray}>
        {tray.map((shape) => (
          <DraggableShape
            key={shape.instanceId}
            shape={shape}
            onDrop={handleDrop}
            onDragMove={handleDragMove}
            onDragEnd={handleDragEnd}
            boardRectRef={boardRectRef}
            onMeasure={measureBoard}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={resetGame}>
        <Text style={styles.resetText}>Tahtayı Sıfırla</Text>
      </TouchableOpacity>

      <Modal visible={gameOver} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Oyun Bitti!</Text>
            <Text style={styles.modalSubtitle}>
              Kalan şekiller tahtaya sığmıyor.
            </Text>
            <View style={styles.modalScoreBox}>
              <Text style={styles.modalScoreLabel}>SKORUN ({playerName})</Text>
              <Text style={styles.modalScoreValue}>{score}</Text>
            </View>

            <Text style={styles.boardTitle}>🏆 Mini Yarışma Sıralaması</Text>
            <LeaderboardList list={leaderboard} currentPlayer={playerName} />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: '#334155', flex: 1, marginRight: 8 }]}
                onPress={onSwitchPlayer}
              >
                <Text style={[styles.modalBtnText, { color: '#FFFFFF' }]}>
                  Oyuncu Değiş
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { flex: 1 }]}
                onPress={resetGame}
              >
                <Text style={styles.modalBtnText}>Tekrar Oyna</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    userSelect: 'none',
  },
  playerBar: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 420,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  playerText: {
    color: '#E2E8F0',
    fontSize: 14,
    fontWeight: 'bold',
  },
  switchBtn: {
    backgroundColor: '#334155',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  switchBtnText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 420,
    justifyContent: 'space-around',
    paddingHorizontal: 16,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: '#334155',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    minWidth: 90,
  },
  statLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 2,
  },
  bonusText: {
    color: '#4ECDC4',
    fontSize: 15,
    fontWeight: 'bold',
    height: 22,
  },
  board: {
    backgroundColor: '#0F172A',
    padding: 2,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#475569',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    width: CELL_SIZE - 2,
    height: CELL_SIZE - 2,
    margin: 1,
    backgroundColor: '#1E293B',
    borderRadius: 3,
  },
  tray: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    maxWidth: 420,
    height: 120,
    paddingHorizontal: 16,
  },
  resetBtn: {
    backgroundColor: '#EF4444',
    paddingVertical: 10,
    paddingHorizontal: 26,
    borderRadius: 8,
    marginBottom: 4,
  },
  resetText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  boardTitle: {
    color: '#FFE66D',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#475569',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  modalSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 14,
  },
  modalScoreBox: {
    backgroundColor: '#0F172A',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  modalScoreLabel: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: 'bold',
  },
  modalScoreValue: {
    color: '#FF9F1C',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 2,
  },
  modalBtnRow: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 12,
  },
  modalBtn: {
    backgroundColor: '#4ECDC4',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalBtnText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: 'bold',
  },
});