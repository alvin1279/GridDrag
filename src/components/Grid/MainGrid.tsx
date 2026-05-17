import React, { useRef, useEffect, useState } from "react";
import { useGridStore } from "../../gridStore";
import {
  updateGridCSSVars,
  calculateGridPositions,
  debounce,
} from "../../gridUtils";
import "./MainGrid.css";

const COLS = 5;
const ROWS = 5;

export default function MainGrid() {
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  const resDiv = useRef<HTMLDivElement>(null);
  const [countRes, setCountRes] = useState(0);
  const obsDiv = useRef<HTMLDivElement>(null);
  const [countObs, setCountObs] = useState(0);

  useEffect(() => {
    const compute = () => {
      updateGridCSSVars();
      let el = resDiv.current;
      if (el) {
        setCountRes((prev) => prev + 1);

        el.innerHTML = " computed change";
      }
    };

    const gridEl = gridRef.current;
    if (!gridEl) return;
    const observer = new ResizeObserver(() => {
      let el = obsDiv.current;
      if (el) {
        setCountObs((prev) => prev + 1);

        el.innerHTML = " resized  change";
      }

      const computed = calculateGridPositions(
        cellRefs.current,
        COLS,
        useGridStore.getState().sizeCache,
      );
      useGridStore.getState().setCells(computed);
    });

    observer.observe(gridEl);

    compute();

    const debouncedCompute = debounce(compute, 150);
    window.addEventListener("resize", debouncedCompute);
    return () => {
      window.removeEventListener("resize", debouncedCompute);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="grid-container-main">
      <div
        className="grid-container"
        style={{ "--cols": COLS, "--rows": ROWS } as React.CSSProperties}
        ref={gridRef}
      >
        {Array.from({ length: COLS * ROWS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              cellRefs.current[i] = el;
            }}
            className="block"
          />
        ))}
      </div>

      <div ref={resDiv}></div>
      <div>{countRes}</div>

      <div ref={obsDiv}></div>
      <div>{countObs}</div>
    </div>
  );
}
