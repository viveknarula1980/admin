"use client";

import React, { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CrashControls from "@/components/crash/CrashControls";
import CrashGameArea from "@/components/crash/CrashGameArea";

const CrashPage = () => {
    const router = useRouter();
    const [betAmount, setBetAmount] = useState(1);
    // Auto cashout target (used only when autoMode is ON)
    const [multiplier, setMultiplier] = useState(2);
    const [autoMode, setAutoMode] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [roundId, setRoundId] = useState(0);
    const [cashOutSignal, setCashOutSignal] = useState(0);
    const [currentMultiplier, setCurrentMultiplier] = useState(1);
    const [gameResult, setGameResult] = useState<{
        type: "win" | "loss" | null;
        multiplier: number | null;
        winAmount: number;
    }>({ type: null, multiplier: null, winAmount: 0 });

    const handleStartGame = () => {
        setIsPlaying(true);
        setRoundId((r) => r + 1);
        setCashOutSignal(0);
        setCurrentMultiplier(1);
        // Reset game result when starting new game
        setGameResult({ type: null, multiplier: null, winAmount: 0 });
    };

    const handleCashOut = () => {
        // Signal child to cash out at the next frame
        setCashOutSignal((s) => s + 1);
    };

    const handleStopAuto = () => {
        setIsPlaying(false);
        setCashOutSignal((s) => s + 1);
    };

    const handleTick = useCallback((m: number) => {
        console.log("Tick : ", m);
        setCurrentMultiplier(m);
    }, []);

    const handleCrash = useCallback(
        (finalM: number) => {
            setIsPlaying(false);
            // Calculate loss amount (player loses their bet)
            const lossAmount = betAmount;
            setGameResult({
                type: "loss",
                multiplier: finalM,
                winAmount: lossAmount,
            });
            console.log("Crashed at", finalM.toFixed(2), "x - Lost $", lossAmount.toFixed(2));
        },
        [betAmount]
    );

    const handleCashedOut = useCallback(
        (m: number) => {
            setIsPlaying(false);
            // Calculate win amount (bet * multiplier - original bet = net profit)
            const totalPayout = betAmount * m;
            const netProfit = totalPayout - betAmount;
            setGameResult({
                type: "win",
                multiplier: m,
                winAmount: netProfit,
            });
            console.log("Cashed out at", m.toFixed(2), "x - Won $", netProfit.toFixed(2), "(Total payout: $", totalPayout.toFixed(2), ")");
        },
        [betAmount]
    );

    return (
        <div className="min-h-screen bg-background pt-10">
            <div className="max-w-[1440px] mx-auto">
                {/* Back Arrow */}
                <div className="mb-6 px-4">
                    <button onClick={() => router.push("/classics")} className="flex items-center gap-2 text-light hover:text-neon-pink transition-colors duration-200 group">
                        <ArrowLeft className="w-5 h-5 group-hover:transform group-hover:-translate-x-1 transition-transform duration-200" />
                        <span className="font-medium">Back to Classics</span>
                    </button>
                </div>
                <div className="flex flex-col-reverse lg:flex-row gap-4">
                    {/* Left Control Panel */}
                    <CrashControls
                        betAmount={betAmount}
                        setBetAmount={setBetAmount}
                        multiplier={multiplier}
                        setMultiplier={setMultiplier}
                        autoMode={autoMode}
                        setAutoMode={setAutoMode}
                        isPlaying={isPlaying}
                        onStartGame={handleStartGame}
                        onCashOut={handleCashOut}
                        onStopAuto={handleStopAuto}
                        currentMultiplier={currentMultiplier}
                    />

                    {/* Main Game Area */}
                    <div className="flex-1">
                        <CrashGameArea betAmount={betAmount} isPlaying={isPlaying} roundId={roundId} autoCashout={autoMode ? multiplier : null} cashOutSignal={cashOutSignal} onTick={handleTick} onCrash={handleCrash} onCashOut={handleCashedOut} gameResult={gameResult} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CrashPage;
