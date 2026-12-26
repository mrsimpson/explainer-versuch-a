// Seeded helpers of the exercise components: the same task number always gives the same order.

/** A small seeded random generator (mulberry32). */
function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The indexes 0 … n-1 in the order of the seed. */
export function order(n: number, seed: number): number[] {
  const next = random(seed * 7919 + 17);
  const list = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [list[i], list[j]] = [list[j] ?? 0, list[i] ?? 0];
  }
  return list;
}

/** The entry of the stock for a task number: the numbers go through the stock in turn. */
export function pick<T>(stock: readonly T[], seed: number): T {
  const item = stock[(Math.max(1, seed) - 1) % stock.length];
  if (item === undefined) throw new Error("the stock of tasks is empty");
  return item;
}

/** The first letter as a capital, for the start of a sentence. */
export const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
