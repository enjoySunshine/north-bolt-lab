import { Image } from '../lib/index.js';

function line(image, label) {
  const stats = image.grainPair();
  console.log(label, stats.scatter, stats.gather, stats.even.toFixed(4));
}

const smallW = 8;
const smallH = 6;
const smallData = new Uint8Array(smallW * smallH);
for (let i = 0; i < smallData.length; i++) smallData[i] = (i * 3) % 16;
const swatch = new Image(smallW, smallH, { colorModel: 'GREY', data: smallData });
line(swatch, 'swatch');

const bigW = 20;
const bigH = 12;
const bigData = new Uint8Array(bigW * bigH);
for (let i = 0; i < bigData.length; i++) bigData[i] = (i * 5) % 32;
const bolt = new Image(bigW, bigH, { colorModel: 'GREY', data: bigData });
line(bolt, 'bolt');
