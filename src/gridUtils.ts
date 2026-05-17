export interface GridCell {
  index: number;
  col: number;
  row: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

// const sizeCache = new Map<string, GridCell[]>();
const MAX_CACHE = 5;

function getWindowSize() {
  return [window.innerHeight, window.innerWidth];
}


export function updateGridCSSVars() {
  const [h, w] = getWindowSize();

  const maxSize = Math.floor(Math.min(w, h, 1400) * 0.7);
  document.documentElement.style.setProperty("--grid-size", `${maxSize}px`);
}

export function calculateGridPositions(
  cellElements: (HTMLDivElement | null)[],
  cols: number,
  cache: Map<string, GridCell[]>
): GridCell[] {
  const [h, w] = getWindowSize();
  const cacheKey = `${w}x${h}`;

  if (cache.has(cacheKey)) return cache.get(cacheKey)!;

const computed: GridCell[] = cellElements
  .filter((el): el is HTMLDivElement => el !== null)
  .map((el, i) => {
    return {
      index: i,
      col: i % cols,
      row: Math.floor(i / cols),
      x: el.offsetLeft,
      y: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    };
  });

  if (cache.size >= MAX_CACHE) {
    const firstKey = cache.keys().next().value;
    if (firstKey) cache.delete(firstKey);
  }
  cache.set(cacheKey, computed);


  return computed;
}

export function debounce<T extends (...args: any[]) => void>(func: T, wait: number) {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return function (this: any, ...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}