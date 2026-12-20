import { GRID_SIZE, SHAPES } from '../constants/shapes';

export const createEmptyGrid = () =>
  Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));

export const getRandomShapes = () => {
  return Array.from({ length: 3 }, (_, idx) => {
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    return { ...shape, instanceId: `${Date.now()}-${idx}-${Math.random()}` };
  });
};

export const canPlaceOnGrid = (currentGrid, shape, row, col) => {
  if (row < 0 || col < 0) return false;
  if (row + shape.h > GRID_SIZE || col + shape.w > GRID_SIZE) return false;

  for (let r = 0; r < shape.h; r++) {
    for (let c = 0; c < shape.w; c++) {
      if (currentGrid[row + r][col + c] !== null) return false;
    }
  }
  return true;
};

export const hasAnyValidMove = (currentGrid, currentTray) => {
  for (const shape of currentTray) {
    for (let r = 0; r <= GRID_SIZE - shape.h; r++) {
      for (let c = 0; c <= GRID_SIZE - shape.w; c++) {
        if (canPlaceOnGrid(currentGrid, shape, r, c)) {
          return true;
        }
      }
    }
  }
  return false;
};