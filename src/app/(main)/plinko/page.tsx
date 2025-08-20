"use client";

import React, { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PlinkoControls from "@/components/plinko/PlinkoControls";
import PlinkoGameArea from "@/components/plinko/PlinkoGameArea";

const PlinkoPage = () => {
    const router = useRouter();
    const [betAmount, setBetAmount] = useState(1);
    const [riskLevel, setRiskLevel] = useState("Medium");
    const [rows, setRows] = useState(13);
    const [balls, setBalls] = useState(1);

    const riskLevels = ["Very Easy", "Easy", "Medium", "Hard", "Very Hard"];
    const [riskIndex, setRiskIndex] = useState(2); // default: "Medium"

    const [isPlaying, setIsPlaying] = useState(false);
    const [dropToken, setDropToken] = useState(0);
    const [totalWin, setTotalWin] = useState(0);

    const generateMultipliers = useCallback((rowCount: number, riskIdx: number): string[] => {
        const slots = rowCount + 1;
        const center = (slots - 1) / 2;
        const riskMap = [0.6, 0.8, 1.0, 1.3, 1.7];
        const edgeBoost = riskMap[riskIdx] ?? 1.0;
        const baseMin = 0.4 + riskIdx * 0.08; // raises minimum slightly with risk
        const result: number[] = [];
        for (let i = 0; i < slots; i++) {
            const dist = Math.abs(i - center) / center; // 0 at center, 1 at edges
            const edgeFactor = 1 + Math.pow(dist, 1.4) * (2.5 * edgeBoost); // higher at edges with risk
            const centerFactor = 1 - Math.pow(1 - dist, 3) * 0.6; // reduces center
            const value = Math.max(baseMin, 0.9 * (1 + edgeFactor - centerFactor));
            result.push(Number(value.toFixed(2)));
        }
        // Normalize a bit to keep middle around ~1x
        const midIndex = Math.floor(center);
        const norm = result[midIndex] > 0 ? 1 / result[midIndex] : 1;
        const normalized = result.map((v) => Number((v * norm).toFixed(2)));
        return normalized.map((v) => `${v}x`);
    }, []);

    const multipliers = useMemo(() => generateMultipliers(rows, riskIndex), [rows, riskIndex, generateMultipliers]);

    const handleDropBalls = () => {
        if (isPlaying) return;
        setTotalWin(0);
        setIsPlaying(true);
        setDropToken((prev) => prev + 1);
    };

    // Automatic cash out when all balls complete
    const handleAutoCashOut = useCallback(() => {
        if (totalWin > 0) {
            // Here you can add logic to add winnings to user balance
            console.log(`Auto cashing out: $${totalWin.toFixed(2)}`);
            // You can dispatch to a global state or call an API to update user balance
        }
        setIsPlaying(false);
    }, [totalWin]);

    const handleBallLanded = useCallback(
        (ballIndex: number, slotIndex: number, multiplier: number) => {
            setTotalWin((prev) => prev + betAmount * multiplier);
        },
        [betAmount]
    );

    const handleRunComplete = useCallback(() => {
        // Automatically cash out when all balls have finished
        handleAutoCashOut();
    }, [handleAutoCashOut]);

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
                    <PlinkoControls
                        betAmount={betAmount}
                        setBetAmount={setBetAmount}
                        riskLevel={riskLevel}
                        setRiskLevel={setRiskLevel}
                        riskIndex={riskIndex}
                        setRiskIndex={setRiskIndex}
                        rows={rows}
                        setRows={setRows}
                        balls={balls}
                        setBalls={setBalls}
                        isPlaying={isPlaying}
                        totalWin={totalWin}
                        onDropBalls={handleDropBalls}
                    />

                    {/* Main Game Area */}
                    <PlinkoGameArea multipliers={multipliers} rows={rows} riskLevel={riskLevel} balls={balls} isPlaying={isPlaying} dropToken={dropToken} onBallLanded={handleBallLanded} onRunComplete={handleRunComplete} />
                </div>
            </div>
        </div>
    );
};

export default PlinkoPage;
