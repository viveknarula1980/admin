import React, { useState, useEffect } from "react";
import CoinFlipAnimation from "./CoinflipAnimation";

interface CoinflipGameAreaProps {
    betAmount: number;
    pickedSide: string;
    numberOfCoins: number;
    minimumToWin: number;
    calculateWinProbability: () => number;
    isFlipping?: boolean;
    onFlipComplete?: (results: ("heads" | "tails")[]) => void;
    gameResults?: {
        results: ("heads" | "tails")[];
        isWin: boolean;
        winAmount: number;
        totalFlips: number;
    } | null;
    onPlayAgain?: () => void;
}

const CoinflipGameArea: React.FC<CoinflipGameAreaProps> = ({ betAmount, pickedSide, numberOfCoins, minimumToWin, calculateWinProbability, isFlipping = false, onFlipComplete, gameResults, onPlayAgain }) => {
    return (
        <div className="glass rounded-xl border border-purple/20 h-[600px] flex flex-col">
            {/* Header */}
            <div className="bg-background-secondary/80 backdrop-blur-sm border-b border-purple/20 p-4 flex-shrink-0">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold text-light">Coin Flip</h3>
                        <p className="text-sm text-soft">
                            Get {minimumToWin}+ {pickedSide} to win
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="bg-background-secondary/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-purple/30">
                            <div className="text-lg font-bold text-neon-pink">{numberOfCoins}</div>
                            <div className="text-xs text-soft">Coin{numberOfCoins > 1 ? "s" : ""}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Animation Area */}
            <div className="flex-1 relative overflow-hidden">
                <CoinFlipAnimation isFlipping={isFlipping} onFlipComplete={onFlipComplete} numberOfCoins={numberOfCoins} />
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
                        <div className={`font-semibold ${gameResults ? (gameResults.isWin ? "text-green-400" : "text-red-400") : "text-soft"}`}>
                            {gameResults ? (gameResults.isWin ? "WIN!" : "LOSE") : "--"}
                        </div>
                    </div>
                    <div>
                        <div className="text-soft">Amount</div>
                        <div className={`text-lg font-bold ${gameResults ? (gameResults.isWin ? "text-green-400" : "text-red-400") : "text-soft"}`}>
                            {gameResults ? (gameResults.isWin ? "+" : "-") + "$" + gameResults.winAmount.toFixed(2) : "--"}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoinflipGameArea;
