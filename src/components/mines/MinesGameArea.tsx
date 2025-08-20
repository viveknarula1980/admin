import React, { useState } from "react";
import MinesGrid from "@/components/mines/MinesGrid";

interface MinesGameAreaProps {
    isPlaying: boolean;
    gridSize: string;
    minesCount: number;
    betAmount: number;
    onGameEnd: (status: string) => void;
}

const MinesGameArea: React.FC<MinesGameAreaProps> = ({ isPlaying, gridSize, minesCount, betAmount, onGameEnd }) => {
    const [gameResult, setGameResult] = useState<{ status: string; multiplier: number } | null>(null);

    const handleGameEnd = (status: string, multiplier: number) => {
        setGameResult({ status, multiplier });
        onGameEnd(status);
    };

    return (
        <div className="glass rounded-xl border border-purple/20 h-[650px] flex flex-col">
            {isPlaying ? (
                <>
                    {/* Game Area */}
                    <div className="flex-1 relative overflow-auto p-4">
                        <MinesGrid gridSize={gridSize} minesCount={minesCount} onGameEnd={handleGameEnd} />
                    </div>
                    {/* Results Section */}
                    <div className="bg-background-secondary/80 backdrop-blur-sm border-t border-purple/20 p-4 flex-shrink-0">
                        <div className="grid grid-cols-3 gap-4 text-center text-sm">
                            <div>
                                <div className="text-soft">Bet Amount</div>
                                <div className="text-light font-semibold">{betAmount.toFixed(2)} FLIP</div>
                            </div>
                            <div>
                                <div className="text-soft">Result</div>
                                <div className={`font-semibold ${gameResult ? (gameResult.status === "won" ? "text-green-400" : "text-red-400") : "text-soft"}`}>{gameResult ? (gameResult.status === "won" ? "WIN!" : "LOSE") : "--"}</div>
                            </div>
                            <div>
                                <div className="text-soft">Amount</div>
                                <div className={`text-lg font-bold ${gameResult ? (gameResult.status === "won" ? "text-green-400" : "text-red-400") : "text-soft"}`}>
                                    {gameResult ? (gameResult.status === "won" ? "+" : "-") + (betAmount * (gameResult.status === "won" ? gameResult.multiplier - 1 : 1)).toFixed(2) + " FLIP" : "--"}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center space-y-4">
                        <div className="w-32 h-32 mx-auto bg-gradient-to-br from-neon-pink/20 to-purple/20 rounded-xl flex items-center justify-center border border-purple/30">
                            <span className="text-6xl">💣</span>
                        </div>
                        <h3 className="text-2xl font-bold text-light">Mines Game</h3>
                        <p className="text-soft">Find the safe tiles and avoid the mines</p>
                        <div className="text-sm text-soft space-y-1">
                            <p>Grid: {gridSize}</p>
                            <p>Mines: {minesCount}</p>
                            <p>Click "Start Game" to begin</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MinesGameArea;
