import React from "react";

interface MinesControlsProps {
    // Bet Controls
    betAmount: number;
    setBetAmount: (amount: number) => void;

    // Grid Size Controls
    gridSize: string;
    setGridSize: (size: string) => void;

    // Mines Count Controls
    minesCount: number;
    setMinesCount: (count: number) => void;
    maxMines: number;
    getMaxMines: (size: string) => number;

    // Game State
    isPlaying: boolean;
    onStartGame: () => void;
    onCashOut: () => void;
}

const MinesControls: React.FC<MinesControlsProps> = ({ betAmount, setBetAmount, gridSize, setGridSize, minesCount, setMinesCount, maxMines, getMaxMines, isPlaying, onStartGame, onCashOut }) => {
    const gridSizes = ["5x5", "6x6", "7x7", "8x8"];

    const handleGridSizeChange = (size: string) => {
        setGridSize(size);
        // Reset mines count if it exceeds new max
        const newMaxMines = getMaxMines(size);
        if (minesCount > newMaxMines) {
            setMinesCount(1);
        }
    };

    return (
        <div className="lg:w-72">
            {/* All Controls in Single Container */}
            <div className="glass rounded-xl p-4 border border-purple/20 space-y-4">
                {/* Bet Amount */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <span className="text-soft text-sm">$</span>
                        <input
                            type="number"
                            value={betAmount}
                            onChange={(e) => setBetAmount(Number(e.target.value))}
                            className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-light focus:border-neon-pink focus:outline-none"
                            min="0.01"
                            step="0.01"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setBetAmount(betAmount / 2)} 
                            className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors"
                        >
                            ÷2
                        </button>
                        <button 
                            onClick={() => setBetAmount(betAmount * 2)} 
                            className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors"
                        >
                            ×2
                        </button>
                    </div>
                </div>

                {/* Grid Size Selection */}
                <div className="space-y-3">
                    <span className="text-soft text-sm">Grid Size</span>
                    <div className="grid grid-cols-2 gap-2">
                        {gridSizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => handleGridSizeChange(size)}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                    gridSize === size 
                                        ? "bg-neon-pink text-light shadow-glow" 
                                        : "bg-background-secondary border border-purple/30 text-soft hover:border-purple/50"
                                }`}
                                disabled={isPlaying}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Mines Count Control */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Mines</span>
                        <span className="text-light font-bold">{minesCount}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => setMinesCount(Math.max(1, minesCount - 1))} 
                            className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors" 
                            disabled={isPlaying}
                        >
                            -
                        </button>
                        <div className="flex-1 px-2">
                            <input 
                                type="range" 
                                min="1" 
                                max={maxMines} 
                                value={minesCount} 
                                onChange={(e) => setMinesCount(Number(e.target.value))} 
                                className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer slider" 
                                disabled={isPlaying}
                            />
                        </div>
                        <button 
                            onClick={() => setMinesCount(Math.min(maxMines, minesCount + 1))} 
                            className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors" 
                            disabled={isPlaying}
                        >
                            +
                        </button>
                    </div>
                    <div className="text-xs text-soft text-center">Max: {maxMines} mines</div>
                </div>

                {/* Game Control Button */}
                {isPlaying ? (
                    <button 
                        onClick={onCashOut} 
                        className="w-full bg-purple text-light px-4 py-2.5 rounded-xl font-bold text-sm hover:shadow-glow"
                    >
                        Cash Out
                    </button>
                ) : (
                    <button 
                        onClick={onStartGame} 
                        className="w-full bg-neon-pink text-light px-4 py-2.5 rounded-xl font-bold text-sm hover:shadow-glow"
                    >
                        Play
                    </button>
                )}
            </div>

            <style jsx>{`
                .slider::-webkit-slider-thumb {
                    appearance: none;
                    height: 20px;
                    width: 20px;
                    border-radius: 50%;
                    background: var(--color-neon-pink);
                    cursor: pointer;
                    box-shadow: 0 0 8px rgba(255, 77, 143, 0.5);
                }

                .slider::-moz-range-thumb {
                    height: 20px;
                    width: 20px;
                    border-radius: 50%;
                    background: var(--color-neon-pink);
                    cursor: pointer;
                    border: none;
                    box-shadow: 0 0 8px rgba(255, 77, 143, 0.5);
                }
            `}</style>
        </div>
    );
};

export default MinesControls;
