export interface GridCell {
  index: number;
  col: number;
  row: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

const sizeCache = new Map<string, GridCell[]>();
const MAX_CACHE = 5;

function getWindowSize() {
  return [window.outerHeight, window.outerWidth];
}


export function updateGridCSSVars() {
  const [h, w] = getWindowSize();

  const maxSize = Math.floor(Math.min(w, h, 1400) * 0.7);
  document.documentElement.style.setProperty("--grid-size", `${maxSize}px`);
}

export function calculateGridPositions(
  cellElements: (HTMLDivElement | null)[],
  cols: number
): GridCell[] {
  const [h, w] = getWindowSize();
  const cacheKey = `${w}x${h}`;

  if (sizeCache.has(cacheKey)) return sizeCache.get(cacheKey)!;

  const computed: GridCell[] = cellElements
    .filter((el): el is HTMLDivElement => el !== null)
    .map((el, i) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      return {
        index: i,
        col: i % cols,
        row: Math.floor(i / cols),
        x: left,
        y: top,
        width,
        height,
      };
    });

  if (sizeCache.size >= MAX_CACHE) {
    const firstKey = sizeCache.keys().next().value;
    if (firstKey) sizeCache.delete(firstKey);
  }
  sizeCache.set(cacheKey, computed);

  return computed;
}

export function debounce<T extends (...args: any[]) => void>(func: T, wait: number) {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return function (this: any, ...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}