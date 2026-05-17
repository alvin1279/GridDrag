import React, { useRef, useEffect } from "react";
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

  useEffect(() => {
    const compute = () => {
      updateGridCSSVars();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          // Using getState() avoids adding setCells as a dep while keeping [] honest
          useGridStore
            .getState()
            .setCells(calculateGridPositions(cellRefs.current, COLS));
        });
      });
    };

    compute();

    const debouncedCompute = debounce(compute, 150);
    window.addEventListener("resize", debouncedCompute);
    return () => window.removeEventListener("resize", debouncedCompute);
  }, []);

  return (
    <div className="grid-container-main">
      <div
        className="grid-container"
        style={{ "--cols": COLS, "--rows": ROWS } as React.CSSProperties}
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
    </div>
  );
}
