interface GameGridProps {
  gridSize: number;
  activePosition?: number | null;
}

export default function GameGrid({
  gridSize,
  activePosition = null,
}: GameGridProps) {
  const cells = Array.from({ length: gridSize * gridSize }, (_, index) => index);

  return (
    <div
      className="game-grid"
      style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
    >
      {cells.map((cell) => (
        <div
          key={cell}
          className={cell === activePosition ? 'game-cell game-cell-active' : 'game-cell'}
        />
      ))}
    </div>
  );
}
