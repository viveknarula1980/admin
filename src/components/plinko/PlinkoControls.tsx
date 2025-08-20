import React from "react";

interface PlinkoControlsProps {
    // Bet Controls
    betAmount: number;
    setBetAmount: (amount: number) => void;

    // Risk Level Controls
    riskLevel: string;
    setRiskLevel: (level: string) => void;
    riskIndex: number;
    setRiskIndex: (index: number) => void;

    // Rows Controls
    rows: number;
    setRows: (rows: number) => void;

    // Balls Controls
    balls: number;
    setBalls: (balls: number) => void;

    // Game State
    isPlaying?: boolean;
    totalWin?: number;
    onDropBalls: () => void;
}

const PlinkoControls: React.FC<PlinkoControlsProps> = ({ betAmount, setBetAmount, riskLevel, setRiskLevel, riskIndex, setRiskIndex, rows, setRows, balls, setBalls, isPlaying = false, totalWin = 0, onDropBalls }) => {
    const riskLevels = ["Very Easy", "Easy", "Medium", "Hard", "Very Hard"];

    return (
        <div className="lg:w-72">
            {/* Results Display */}
            {totalWin > 0 && (
                <div className="glass rounded-xl p-3 border border-purple/20 mb-3 bg-gradient-to-r from-neon-pink/10 to-purple/10">
                    <div className="text-center">
                        <div className="text-xs text-soft mb-1">Total Winnings</div>
                        <div className="text-lg font-bold text-neon-pink">${totalWin.toFixed(2)}</div>
                        <div className="text-xs text-soft mt-1">
                            Profit: <span className={totalWin >= betAmount ? "text-green-400" : "text-red-400"}>${(totalWin - betAmount).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* All Controls in Single Container */}
            <div className="glass rounded-xl p-3 border border-purple/20 space-y-3 h-[600px] flex flex-col gap-4">
                {/* Bet Amount */}
                <div className="space-y-2 flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <span className="text-soft text-sm">$</span>
                        <input
                            type="number"
                            value={betAmount}
                            onChange={(e) => setBetAmount(Number(e.target.value))}
                            className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-sm text-light focus:border-neon-pink focus:outline-none"
                            min="0.01"
                            step="0.01"
                            disabled={isPlaying}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setBetAmount(betAmount / 2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-xs text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            ÷2
                        </button>
                        <button onClick={() => setBetAmount(betAmount * 2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-xs text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            ×2
                        </button>
                    </div>
                </div>

                {/* Risk Level */}
                <div className="space-y-2 flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Risk Level</span>
                        <span className="text-light font-bold text-sm">{riskLevel}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="4"
                        value={riskIndex}
                        onChange={(e) => {
                            const newIndex = Number(e.target.value);
                            setRiskIndex(newIndex);
                            setRiskLevel(riskLevels[newIndex]);
                        }}
                        className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer slider"
                        disabled={isPlaying}
                    />
                    <div className="flex justify-between text-xs text-soft">
                        {riskLevels.map((level, idx) => (
                            <span key={idx} className={idx === riskIndex ? "text-light font-bold" : ""}>
                                {level.split(" ")[0]}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Rows */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Rows</span>
                        <span className="text-light font-bold text-sm">{rows}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setRows(Math.max(8, rows - 1))} className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            -
                        </button>
                        <div className="flex-1 px-2">
                            <input type="range" min="8" max="16" value={rows} onChange={(e) => setRows(Number(e.target.value))} className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer slider" disabled={isPlaying} />
                        </div>
                        <button onClick={() => setRows(Math.min(16, rows + 1))} className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            +
                        </button>
                    </div>
                    <div className="text-xs text-soft text-center">Range: 8-16 rows</div>
                </div>

                {/* Balls */}
                <div className="space-y-2 flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Balls</span>
                        <span className="text-light font-bold text-sm">{balls}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setBalls(Math.max(1, balls - 1))} className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            -
                        </button>
                        <div className="flex-1 px-2">
                            <input type="range" min="1" max="100" value={balls} onChange={(e) => setBalls(Number(e.target.value))} className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer slider" disabled={isPlaying} />
                        </div>
                        <button onClick={() => setBalls(Math.min(100, balls + 1))} className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            +
                        </button>
                    </div>
                    <div className="text-xs text-soft text-center">Max: 100 balls</div>
                </div>

                {/* Game Control Buttons */}
                <div className="space-y-2 mt-8">
                    <button onClick={onDropBalls} className="w-full bg-neon-pink text-light px-4 py-2.5 rounded-xl font-bold text-sm hover:shadow-glow transition-all duration-300" disabled={isPlaying}>
                        Drop {balls} Ball{balls > 1 ? "s" : ""}
                    </button>
                </div>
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

export default PlinkoControls;
