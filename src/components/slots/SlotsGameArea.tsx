import React from "react";

interface SlotsGameAreaProps {
    betAmount: number;
    jackpotAmount: number;
    lastWin: number;
    autoSpin: boolean;
    autoSpinCount: number;
    symbolsGrid: string[]; // length 15, 3x5 grid
    isPlaying: boolean;
    balance: number;
    serverSeedHash?: string;
    clientSeed?: string;
    nonce?: number;
}

const SlotsGameArea: React.FC<SlotsGameAreaProps> = ({ betAmount, jackpotAmount, lastWin, autoSpin, autoSpinCount, symbolsGrid, isPlaying, balance, serverSeedHash, clientSeed, nonce }) => {
    const getCell = (row: number, col: number) => symbolsGrid[row * 5 + col];

    return (
        <div className="glass rounded-xl border border-purple/20 h-[600px] flex flex-col">
            {/* Slot Machine Display */}
            <div className="flex-1 flex flex-col items-center justify-center p-8">
                <div className="text-center space-y-6">
                    <h3 className="text-2xl font-bold text-light">Slot Machine</h3>

                    {/* Slot Reels */}
                    <div className="bg-background-secondary/50 rounded-xl p-6 border border-purple/30">
                        <div className={`grid grid-cols-5 gap-4 mb-4 transition-transform duration-200 ${isPlaying ? "opacity-90" : "opacity-100"}`}>
                            {Array.from({ length: 3 }).map((_, row) =>
                                Array.from({ length: 5 }).map((_, col) => {
                                    const i = row * 5 + col;
                                    return (
                                        <div key={`${row}-${col}`} className={`w-16 h-16 bg-background border border-purple/20 rounded-lg flex items-center justify-center text-2xl ${isPlaying ? "animate-pulse" : ""}`}>
                                            {getCell(row, col)}
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        {/* Jackpot indicator */}
                        <div className="text-center">
                            <span className="text-neon-pink text-sm font-bold">🎰 JACKPOT SLOT 🎰</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Simple spinning overlay */}
            {isPlaying && (
                <div className="absolute inset-4 border-2 border-dashed border-purple/20 rounded-lg flex items-center justify-center pointer-events-none">
                    <span className="text-purple/60 text-sm">Spinning...</span>
                </div>
            )}

            {/* Removed old top-right win display (overlays handled at bottom) */}

            {/* Balance Display */}
            <div className="absolute top-4 left-4 bg-background-secondary/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-purple/30">
                <div className="text-center">
                    <div className="text-lg font-bold text-light">${balance.toFixed(2)}</div>
                    <div className="text-xs text-soft">Balance</div>
                </div>
            </div>

            {/* Results Section */}
            <div className="bg-background-secondary/80 backdrop-blur-sm border-t border-purple/20 p-4 flex-shrink-0">
                <div className="grid grid-cols-3 gap-4 text-center text-sm">
                    <div>
                        <div className="text-soft">Bet Amount</div>
                        <div className="text-light font-semibold">${betAmount.toFixed(2)}</div>
                    </div>
                    <div>
                        <div className="text-soft">Result</div>
                        <div className={`font-semibold ${isPlaying ? "text-soft" : lastWin > 0 ? "text-green-400" : "text-red-400"}`}>{isPlaying ? "--" : lastWin > 0 ? "WIN!" : "LOSE"}</div>
                    </div>
                    <div>
                        <div className="text-soft">Amount</div>
                        <div className={`text-lg font-bold ${isPlaying ? "text-soft" : lastWin > 0 ? "text-green-400" : "text-red-400"}`}>{isPlaying ? "--" : lastWin > 0 ? `+$${lastWin.toFixed(2)}` : `-$${betAmount.toFixed(2)}`}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SlotsGameArea;
