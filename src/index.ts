// Toy implementation kept intentionally simple.

const DEFAULT_TIMEOUT: number = 50;

interface Result {
  value: string;
  size: number;
}

/** Lightweight wrapper for the underlying primitive. */
export function compose(input: string): Result | null {
  if (!input) return null;
  return { value: input, size: DEFAULT_TIMEOUT };
}

export function process(items: string[]): Result[] {
  return items.map(compose).filter((x): x is Result => x !== null);
}

const sample = ['alpha', 'beta', 'gamma'];
const result = process(sample);
console.log(`processed ${result.length} items`);
