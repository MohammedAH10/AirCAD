import test from 'node:test';
import assert from 'node:assert/strict';
import { GestureEngine } from '../src/gestureEngine.js';

function landmarks(set) {
  const points = Array.from({ length: 21 }, () => ({ x: 0.5, y: 0.5, z: 0 }));
  for (const [index, x, y] of set) points[index] = { x, y, z: 0 };
  return points;
}

function okSign() {
  return landmarks([
    [0, 0.5, 0.8],
    [1, 0.47, 0.72], [2, 0.46, 0.65], [3, 0.45, 0.55], [4, 0.44, 0.48],
    [5, 0.45, 0.6], [6, 0.43, 0.54], [7, 0.43, 0.5], [8, 0.44, 0.48],
    [9, 0.5, 0.6], [10, 0.5, 0.5], [11, 0.5, 0.35], [12, 0.5, 0.2],
    [13, 0.55, 0.6], [14, 0.55, 0.48], [15, 0.55, 0.32], [16, 0.55, 0.18],
    [17, 0.6, 0.6], [18, 0.6, 0.5], [19, 0.6, 0.35], [20, 0.6, 0.2],
  ]);
}

function pinchSign() {
  return landmarks([
    [0, 0.5, 0.8],
    [1, 0.44, 0.65], [2, 0.43, 0.52], [3, 0.42, 0.42], [4, 0.41, 0.35],
    [5, 0.44, 0.6], [6, 0.43, 0.5], [7, 0.42, 0.42], [8, 0.41, 0.35],
    [9, 0.5, 0.6], [10, 0.5, 0.5], [11, 0.5, 0.35], [12, 0.5, 0.2],
    [13, 0.55, 0.6], [14, 0.55, 0.48], [15, 0.55, 0.32], [16, 0.55, 0.18],
    [17, 0.6, 0.6], [18, 0.6, 0.5], [19, 0.6, 0.35], [20, 0.6, 0.2],
  ]);
}

function detect(points) {
  const engine = new GestureEngine();
  let output;
  for (let i = 0; i < 12; i++) {
    output = engine.update(
      [{ landmarks: points, score: 1, label: 'Right' }],
      0.1 + i * 0.1,
      (point) => ({ x: 1 - point.x, y: point.y }),
      1,
    );
  }
  return output.hands[0];
}

test('recognises the OK sign separately from a pinch', () => {
  assert.equal(detect(okSign()).gesture, 'OK');
  assert.equal(detect(pinchSign()).gesture, 'PINCH');
});
