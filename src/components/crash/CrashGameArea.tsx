"use client";

import React, { useState } from "react";
import CrashChart from "./CrashChart";
import CrashHUD from "./CrashHUD";
import CrashStats from "./CrashStats";

interface CrashGameAreaProps {
    betAmount: number;
    isPlaying: boolean;
    roundId: number;
    autoCashout: number | null;
    cashOutSignal: number;
    onTick: (multiplier: number, elapsedMs: number) => void;
    onCrash: (finalMultiplier: number) => void;
    onCashOut: (cashoutMultiplier: number) => void;
    gameResult: {
        type: "win" | "loss" | null;
        multiplier: number | null;
        winAmount: number;
    };
}

const CrashGameArea: React.FC<CrashGameAreaProps> = ({ betAmount, isPlaying, roundId, autoCashout, cashOutSignal, onTick, onCrash, onCashOut, gameResult }) => {
    // Display multiplier state for HUD
    const [displayMultiplier, setDisplayMultiplier] = useState<number>(1);

    const handleMultiplierUpdate = (multiplier: number) => {
        setDisplayMultiplier(multiplier);
    };

    return (
        <div className="glass rounded-xl border border-purple/20 h-[600px] flex flex-col">
            <div className="flex-1 relative overflow-hidden">
                <CrashChart isPlaying={isPlaying} roundId={roundId} autoCashout={autoCashout} cashOutSignal={cashOutSignal} onTick={onTick} onCrash={onCrash} onCashOut={onCashOut} onMultiplierUpdate={setDisplayMultiplier} />
                <CrashHUD displayMultiplier={displayMultiplier} />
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
                        <div className={`font-semibold ${
                            gameResult.type === 'win' ? 'text-green-400' : 
                            gameResult.type === 'loss' ? 'text-red-400' : 'text-soft'
                        }`}>
                            {gameResult.type === 'win' ? 'WIN!' : gameResult.type === 'loss' ? 'CRASHED' : '--'}
                        </div>
                    </div>
                    <div>
                        <div className="text-soft">Amount</div>
                        <div className={`text-lg font-bold ${
                            gameResult.type === 'win' ? 'text-green-400' : 
                            gameResult.type === 'loss' ? 'text-red-400' : 'text-soft'
                        }`}>
                            {gameResult.type ? (gameResult.type === 'win' ? '+' : '-') + '$' + Math.abs(gameResult.winAmount).toFixed(2) : '--'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CrashGameArea;
