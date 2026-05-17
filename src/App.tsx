import { useRef, useMemo } from "react";
import "./App.css";
import MainGrid from "./components/Grid/MainGrid";
import MovingBlock from "./components/MovingBlock/MovingBlock";
import { useGridStore } from "./gridStore";

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const rawCells = useGridStore((state) => state.cells);

  // getBoundingClientRect() returns viewport-relative coords.
  // Subtract the container's offset so block positions are
  // relative to .main-page instead.
  const cells = rawCells;
  // const cells = useMemo(() => {
  //   if (!mainRef.current || rawCells.length === 0) return [];
  //   const { left, top } = mainRef.current.getBoundingClientRect();
  //   return rawCells.map((cell) => ({
  //     ...cell,
  //     x: cell.x - left,
  //     y: cell.y - top,
  //   }));
  // }, [rawCells]);

  return (
    <div className="main-page" ref={mainRef}>
      <MainGrid />
      {cells.length > 0 && (
        <MovingBlock
          x={cells[0].x}
          y={cells[0].y}
          w={cells[0].width}
          h={cells[0].height}
        />
      )}
    </div>
  );
}

export default App;