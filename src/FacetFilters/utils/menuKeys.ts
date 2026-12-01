const DOWN = 'ArrowDown';
const UP = 'ArrowUp';

/** The index focus moves to on an arrow key in a list of `count` items (wrapping), or null for any other key. */
export function nextMenuIndex(current: number, count: number, key: string): number | null {
  if (count === 0) return null;
  if (key === DOWN) return current < 0 ? 0 : (current + 1) % count;
  if (key === UP) return current < 0 ? count - 1 : (current - 1 + count) % count;
  return null;
}
