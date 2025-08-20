"use client";

import React, { useEffect, useState } from "react";

type Cell = {
    isMine: boolean;
    isRevealed: boolean;
};

interface MinesGridProps {
    gridSize: string;
    minesCount: number;
    onGameEnd: (status: "won" | "lost", multiplier: number) => void;
}

const MinesGrid: React.FC<MinesGridProps> = ({ gridSize, minesCount, onGameEnd }) => {
    const [grid, setGrid] = useState<Cell[][]>([]);
    const [picks, setPicks] = useState(0);
    const [multiplier, setMultiplier] = useState(1);
    const [firstClick, setFirstClick] = useState(true);
    const [revealedCount, setRevealedCount] = useState(0);
    const [gameEnded, setGameEnded] = useState(false);

    const [rows, cols] = gridSize.split("x").map(Number);
    const totalCells = rows * cols;

    // Helper to create a fresh grid
    const createGrid = (excludeIndex?: number): Cell[][] => {
        const flat: Cell[] = Array.from({ length: totalCells }, () => ({
            isMine: false,
            isRevealed: false,
        }));

        let placed = 0;
        while (placed < minesCount) {
            const i = Math.floor(Math.random() * totalCells);
            if (i !== excludeIndex && !flat[i].isMine) {
                flat[i].isMine = true;
                placed++;
            }
        }

        const newGrid: Cell[][] = [];
        for (let r = 0; r < rows; r++) {
            newGrid.push(flat.slice(r * cols, (r + 1) * cols));
        }

        return newGrid;
    };

    // Reset game when props change
    useEffect(() => {
        setGrid(createGrid());
        setPicks(0);
        setMultiplier(1);
        setFirstClick(true);
        setRevealedCount(0);
        setGameEnded(false);
    }, [gridSize, minesCount]);

    // Calculate odds-based multiplier
    const updateMultiplier = (pickCount: number) => {
        let mult = 1;
        for (let i = 0; i < pickCount; i++) {
            const safeTiles = totalCells - minesCount - i;
            const totalLeft = totalCells - i;
            mult *= totalLeft / safeTiles;
        }
        return mult;
    };

    const revealCell = (r: number, c: number) => {
        if (grid[r][c].isRevealed || gameEnded) return;

        // First click = regenerate grid safely
        if (firstClick) {
            const safeIndex = r * cols + c;
            const newGrid = createGrid(safeIndex);
            newGrid[r][c].isRevealed = true;
            setGrid(newGrid);
            setFirstClick(false);
            setRevealedCount(1);
            setPicks(1);
            setMultiplier(updateMultiplier(1));
            return;
        }

        const cell = grid[r][c];
        if (cell.isRevealed) return;

        const updatedGrid = [...grid.map((row) => [...row])];
        updatedGrid[r][c].isRevealed = true;
        setGrid(updatedGrid);

        if (cell.isMine) {
            setGameEnded(true);
            onGameEnd("lost", multiplier);
        } else {
            const newRevealed = revealedCount + 1;
            setRevealedCount(newRevealed);
            const newPicks = picks + 1;
            setPicks(newPicks);
            const newMultiplier = updateMultiplier(newPicks);
            setMultiplier(newMultiplier);

            if (newRevealed === totalCells - minesCount) {
                setGameEnded(true);
                onGameEnd("won", newMultiplier);
            }
        }
    };

    return (
        <div className="flex flex-col gap-2 h-full">
            {/* Stats */}
            <div className="flex justify-between text-light text-sm px-2 flex-shrink-0">
                <div>Picks: {picks}</div>
                <div>Multiplier: {multiplier.toFixed(2)}×</div>
            </div>

            {/* Grid Container */}
            <div className="flex-1 min-h-0 flex items-center justify-center">
                <div
                    className="grid"
                    style={{
                        gridTemplateColumns: `repeat(${cols}, 1fr)`,
                        gridTemplateRows: `repeat(${rows}, 1fr)`,
                        gap: cols > 10 || rows > 10 ? "2px" : cols > 6 || rows > 6 ? "4px" : "6px",
                        // Calculate the maximum square size that fits
                        ["--cell-size" as any]: `min(${Math.floor((600 - 32 - (cols - 1) * (cols > 10 || rows > 10 ? 2 : cols > 6 || rows > 6 ? 4 : 6)) / cols)}px, ${Math.floor((600 - 80 - (rows - 1) * (cols > 10 || rows > 10 ? 2 : cols > 6 || rows > 6 ? 4 : 6)) / rows)}px)`,
                        width: `calc(var(--cell-size) * ${cols} + ${(cols - 1) * (cols > 10 || rows > 10 ? 2 : cols > 6 || rows > 6 ? 4 : 6)}px)`,
                        height: `calc(var(--cell-size) * ${rows} + ${(rows - 1) * (cols > 10 || rows > 10 ? 2 : cols > 6 || rows > 6 ? 4 : 6)}px)`,
                    }}
                >
                    {grid.map((row, rIdx) =>
                        row.map((cell, cIdx) => (
                            <div
                                key={`${rIdx}-${cIdx}`}
                                onClick={() => revealCell(rIdx, cIdx)}
                                className={`
                            rounded-lg flex items-center justify-center font-bold 
                            transition-all duration-150 cursor-pointer
                            ${cols > 12 || rows > 12 ? "text-xs" : cols > 8 || rows > 8 ? "text-sm" : cols > 5 || rows > 5 ? "text-lg" : "text-2xl"}
                            ${cell.isRevealed ? (cell.isMine ? "bg-red-600 text-white" : "bg-green-600 text-white") : "bg-background-secondary hover:bg-background text-purple/40 hover:scale-95"}
                        `}
                                style={{
                                    width: "var(--cell-size)",
                                    height: "var(--cell-size)",
                                }}
                            >
                                {cell.isRevealed ? (cell.isMine ? "💣" : "💎") : ""}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default MinesGrid;
