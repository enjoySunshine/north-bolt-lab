import { expect, test } from 'vitest';

import { Image } from '../../Image.ts';

function makeImage(
  width: number,
  height: number,
  multiplier: number,
  modulus: number,
) {
  const data = new Uint8Array(width * height);
  for (let i = 0; i < data.length; i++) {
    data[i] = (i * multiplier) % modulus;
  }
  return new Image(width, height, { colorModel: 'GREY', data });
}

test('grainPair on the 8x6 swatch', () => {
  const image = makeImage(8, 6, 3, 16);
  const stats = image.grainPair();

  expect(stats.scatter).toBe(1338);
  expect(stats.gather).toBe(126);
  expect(stats.even.toFixed(4)).toBe('9.4286');
});

test('grainPair on the 20x12 bolt', () => {
  const image = makeImage(20, 12, 5, 32);
  const stats = image.grainPair();

  expect(stats.scatter).toBe(29636);
  expect(stats.gather).toBe(1648);
  expect(stats.even.toFixed(4)).toBe('33.5476');
});
