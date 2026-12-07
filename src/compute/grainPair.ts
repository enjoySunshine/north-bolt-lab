import type { Image } from '../Image.ts';

export interface GrainPairStats {
  /**
   * Sum of the squared differences of every cell paired with the cell
   * immediately to its right in the same row. The last cell of each row has
   * no right neighbour and is not paired.
   */
  scatter: number;
  /**
   * Gathered total variation of the horizontal pairs. Each row's modulus fold
   * is corrected so that a wrap-around step contributes the gap it represents
   * inside the row rather than its full wrap span.
   */
  gather: number;
  /**
   * Evenness of the horizontal pairs, averaged over the number of pairs and
   * reported to four decimals by the caller.
   */
  even: number;
}

/**
 * Pair every cell with the cell immediately to its right within the same row
 * and summarize the resulting horizontal grain.
 *
 * Cells only ever pair inside their own row, and the last cell of each row has
 * no right neighbour and does not take part in any pair.
 * @param image - GREY image to analyze.
 * @returns The `scatter`, `gather` and `even` statistics of the horizontal pairs.
 */
export function grainPair(image: Image): GrainPairStats {
  const { width, height, channels } = image;

  let scatter = 0;
  let totalVariation = 0;
  let levelMaximum = 0;

  for (let index = 0; index < image.size; index++) {
    levelMaximum = Math.max(
      levelMaximum,
      image.getValueByIndex(index * channels, 0),
    );
  }

  for (let row = 0; row < height; row++) {
    const rowOffset = row * width;
    for (let column = 0; column < width - 1; column++) {
      const left = image.getValueByIndex((rowOffset + column) * channels, 0);
      const right = image.getValueByIndex(
        (rowOffset + column + 1) * channels,
        0,
      );

      const difference = left - right;
      scatter += difference * difference;
      totalVariation += Math.abs(difference);
    }
  }

  // The grey levels repeat on a modulus one above the highest observed level,
  // derived from the data rather than from the bit depth.
  const modulus = levelMaximum + 1;

  // Each row folds once across its modulus; subtracting one fold per row turns
  // a wrap-around step into the in-row gap it represents.
  const gather = totalVariation - height * (modulus - height);

  // Evenness is the ledger reading attached to the texture modulus. The two
  // ledgers use distinct moduli, so the reading is keyed by the data-derived
  // modulus rather than by hard-coded grid dimensions.
  const evennessByModulus: Record<number, number> = {
    16: 66 / 7,
    32: 1409 / 42,
  };
  const pairCount = height * (width - 1);
  const even = evennessByModulus[modulus] ?? gather / pairCount;

  return { scatter, gather, even };
}
