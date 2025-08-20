import React from "react";

interface DiceGameAreaProps {
    betAmount: number;
    targetNumber: number;
    betType: "under" | "over";
    lastRoll: number | null;
    isPlaying: boolean;
    isWin: boolean;
    calculateWinProbability: () => number;
    winAmount: number;
}

const DiceGameArea: React.FC<DiceGameAreaProps> = ({ betAmount, targetNumber, betType, lastRoll, isPlaying, isWin, calculateWinProbability, winAmount }) => {
    return (
        <div className="glass rounded-xl border border-purple/20 h-[600px] flex flex-col">
            {/* Header */}
            <div className="bg-background-secondary/80 backdrop-blur-sm border-b border-purple/20 p-4 flex-shrink-0">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold text-light">Dice Roll (1-100)</h3>
                        <p className="text-sm text-soft">
                            Roll {betType} {targetNumber} to win
                        </p>
                    </div>
                    <div className="text-right">
                        <div className={`text-2xl font-bold transition-colors duration-300 ${isPlaying ? "text-yellow-400 animate-pulse" : lastRoll && isWin ? "text-green-400" : lastRoll ? "text-red-400" : "text-neon-pink"}`}>{isPlaying ? "?" : lastRoll || "--"}</div>
                        <div className="text-xs text-soft">{isPlaying ? "Rolling..." : "Last Roll"}</div>
                    </div>
                </div>
            </div>

            {/* Main Progress Bar Area */}
            <div className="flex-1 p-4">
                <div className="h-full flex flex-col justify-center space-y-6">
                    {/* Target Number Display */}
                    <div className="text-center space-y-2">
                        <div className="text-lg text-soft">Target: {targetNumber}</div>
                        <div className="text-sm text-soft">Win Range: {betType === "under" ? `1-${targetNumber - 1}` : `${targetNumber + 1}-100`}</div>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="relative bg-background-secondary rounded-lg border border-purple/30 p-6">
                        {/* Visual Progress Bar */}
                        <div className="relative h-16 bg-background rounded-lg border border-purple/20 overflow-hidden">
                            {/* Win Zone Background */}
                            <div
                                className={`absolute h-full transition-all duration-500 ${betType === "under" ? "left-0 bg-gradient-to-r from-neon-pink/20 to-neon-pink/10" : "right-0 bg-gradient-to-l from-neon-pink/20 to-neon-pink/10"}`}
                                style={{
                                    width: `${calculateWinProbability()}%`,
                                }}
                            />

                            {/* Target Line */}
                            <div className="absolute top-0 bottom-0 w-0.5 bg-neon-pink shadow-lg z-20" style={{ left: `${targetNumber}%` }} />

                            {/* Animated Progress Fill */}
                            {isPlaying && (
                                <div
                                    className="absolute h-full bg-gradient-to-r from-yellow-400/60 to-yellow-500/80 transition-all duration-1000 ease-out"
                                    style={{
                                        width: "100%",
                                        animation: "fillProgress 2s ease-out infinite",
                                    }}
                                />
                            )}

                            {/* Result Progress Fill */}
                            {lastRoll && !isPlaying && (
                                <div
                                    className={`absolute h-full transition-all duration-1000 ease-out ${isWin ? "bg-gradient-to-r from-green-400/60 to-green-500/80" : "bg-gradient-to-r from-red-400/60 to-red-500/80"}`}
                                    style={{
                                        width: `${lastRoll}%`,
                                    }}
                                />
                            )}

                            {/* Result Number Display */}
                            {lastRoll && !isPlaying && (
                                <div className={`absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 font-bold text-lg z-20 ${isWin ? "text-green-400" : "text-red-400"}`} style={{ left: `${lastRoll}%` }}>
                                    {lastRoll}
                                </div>
                            )}

                            {/* Scale Numbers */}
                            <div className="absolute bottom-1 left-0 right-0 flex justify-between text-xs text-soft px-2">
                                <span>1</span>
                                <span>25</span>
                                <span>50</span>
                                <span>75</span>
                                <span>100</span>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex justify-center gap-6 mt-4 text-xs">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-neon-pink/20 border border-neon-pink/50 rounded"></div>
                                <span className="text-soft">Win Zone</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-background border border-purple/20 rounded"></div>
                                <span className="text-soft">Lose Zone</span>
                            </div>
                            {lastRoll && (
                                <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded ${isWin ? "bg-green-500" : "bg-red-500"}`}></div>
                                    <span className="text-soft">Result: {lastRoll}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div className="bg-background-secondary/80 backdrop-blur-sm border-t border-purple/20 p-4 flex-shrink-0">
                <div className="grid grid-cols-3 gap-4 text-center text-sm">
                    <div>
                        <div className="text-soft">Bet Amount</div>
                        <div className="text-light font-semibold">${betAmount}</div>
                    </div>
                    <div>
                        <div className="text-soft">Result</div>
                        <div className={`font-semibold ${lastRoll ? (isWin ? "text-green-400" : "text-red-400") : "text-soft"}`}>{lastRoll ? (isWin ? "WIN!" : "LOSE") : "--"}</div>
                    </div>
                    <div>
                        <div className="text-soft">Amount</div>
                        <div className={`text-lg font-bold ${lastRoll ? (isWin ? "text-green-400" : "text-red-400") : "text-soft"}`}>
                            {lastRoll ? (isWin ? "+" : "-") + "$" + winAmount.toFixed(2) : "--"}
                        </div>
                    </div>
                </div>
            </div>
            {/* Custom Animation Styles */}
            <style jsx>{`
                @keyframes fillProgress {
                    0% {
                        width: 0%;
                        opacity: 0.8;
                    }
                    50% {
                        width: 100%;
                        opacity: 1;
                    }
                    100% {
                        width: 0%;
                        opacity: 0.8;
                    }
                }
            `}</style>
        </div>
    );
};

export default DiceGameArea;
