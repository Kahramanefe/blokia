import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, PanResponder, Animated, Platform } from 'react-native';
import { CELL_SIZE, TRAY_CELL, DRAG_SCALE } from '../constants/shapes';

// Bloğun parmağın ne kadar yukarısında duracağı (parmak bloğu kapatmasın diye)
const DRAG_OFFSET_Y = Platform.OS === 'web' ? 0 : 70;
const BOARD_INSET = 4; // board padding (2) + borderWidth (2)

export default function DraggableShape({
  shape,
  onDrop,
  onDragMove,
  onDragEnd,
  boardRectRef,
  onMeasure,
}) {
  const pan = useRef(new Animated.ValueXY()).current;
  const scale = useRef(new Animated.Value(1)).current;
  const zIndexRef = useRef(1);

  const onDropRef = useRef(onDrop);
  const onDragMoveRef = useRef(onDragMove);
  const onDragEndRef = useRef(onDragEnd);
  const onMeasureRef = useRef(onMeasure);

  useEffect(() => {
    onDropRef.current = onDrop;
    onDragMoveRef.current = onDragMove;
    onDragEndRef.current = onDragEnd;
    onMeasureRef.current = onMeasure;
  }, [onDrop, onDragMove, onDragEnd, onMeasure]);

  // Parmak koordinatından tahtadaki (row, col) sol-üst köşesini hassas hesapla
  const getTargetCell = (moveX, moveY) => {
    const rect = boardRectRef.current;
    if (!rect) return null;

    // Bloğun görsel merkezini parmağın DRAG_OFFSET_Y kadar üstüne al
    const visualCenterX = moveX;
    const visualCenterY = moveY - DRAG_OFFSET_Y;

    // Merkezin tahta içi koordinatı
    const relX = visualCenterX - (rect.x + BOARD_INSET);
    const relY = visualCenterY - (rect.y + BOARD_INSET);

    // Sol-üst hücrenin indeksi (Math.round ile en yakın kareye tam oturur)
    const col = Math.round(relX / CELL_SIZE - shape.w / 2);
    const row = Math.round(relY / CELL_SIZE - shape.h / 2);

    return { row, col };
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        onMeasureRef.current();
        zIndexRef.current = 999;

        // Mobilde tuttuğun anda blok parmağın üstüne sıçrar
        pan.setValue({ x: 0, y: -DRAG_OFFSET_Y });

        Animated.timing(scale, {
          toValue: DRAG_SCALE,
          duration: 50,
          useNativeDriver: true,
        }).start();
      },
      onPanResponderMove: (e, gestureState) => {
        pan.setValue({
          x: gestureState.dx,
          y: gestureState.dy - DRAG_OFFSET_Y,
        });

        const cell = getTargetCell(gestureState.moveX, gestureState.moveY);
        if (cell) {
          onDragMoveRef.current(shape, cell.row, cell.col);
        }
      },
      onPanResponderRelease: (e, gestureState) => {
        zIndexRef.current = 1;
        onDragEndRef.current();

        const cell = getTargetCell(gestureState.moveX, gestureState.moveY);
        let placed = false;

        if (cell) {
          placed = onDropRef.current(shape, cell.row, cell.col);
        }

        if (!placed) {
          Animated.parallel([
            Animated.timing(pan, {
              toValue: { x: 0, y: 0 },
              duration: 100,
              useNativeDriver: true,
            }),
            Animated.timing(scale, {
              toValue: 1,
              duration: 100,
              useNativeDriver: true,
            }),
          ]).start();
        }
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.shapeContainer,
        {
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
            { scale },
          ],
          zIndex: zIndexRef.current,
          cursor: Platform.OS === 'web' ? 'grab' : undefined,
        },
      ]}
    >
      {Array.from({ length: shape.h }).map((_, r) => (
        <View key={r} style={{ flexDirection: 'row' }}>
          {Array.from({ length: shape.w }).map((_, c) => (
            <View
              key={c}
              style={{
                width: TRAY_CELL - 2,
                height: TRAY_CELL - 2,
                margin: 1,
                backgroundColor: shape.color,
                borderRadius: 3,
                borderWidth: 1,
                borderColor: 'rgba(0,0,0,0.2)',
              }}
            />
          ))}
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shapeContainer: {
    padding: 6,
  },
});