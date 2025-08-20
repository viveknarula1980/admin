"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import DiceControls from "@/components/dice/DiceControls";
import DiceGameArea from "@/components/dice/DiceGameArea";

type BetType = "under" | "over";

const DicePage = () => {
    const router = useRouter();
    const [betAmount, setBetAmount] = useState(1);
    const [targetNumber, setTargetNumber] = useState(50);
    const [betType, setBetType] = useState<BetType>("under");
    const [isPlaying, setIsPlaying] = useState(false);
    const [lastRoll, setLastRoll] = useState<number | null>(null);

    // Reset lastRoll when bet parameters change to prevent incorrect win/loss display
    useEffect(() => {
        setLastRoll(null);
    }, [targetNumber, betType]);

    const handleRollDice = () => {
        setIsPlaying(true);
        // Simulate dice roll (1-100)
        const rollResult = Math.floor(Math.random() * 100) + 1;
        setTimeout(() => {
            setLastRoll(rollResult);
            setIsPlaying(false);
        }, 2000);
        console.log(`Rolling dice... Target: ${betType} ${targetNumber}`);
    };

    // Calculate win probability based on target number and bet type
    const calculateWinProbability = (): number => {
        if (betType === "under") {
            // Win if roll is less than target (1 to targetNumber-1)
            return Math.max(0, ((targetNumber - 1) / 100) * 100);
        } else {
            // Win if roll is greater than target (targetNumber+1 to 100)
            return Math.max(0, ((100 - targetNumber) / 100) * 100);
        }
    };

    // Calculate potential payout based on probability
    const calculatePayout = () => {
        const winProb = calculateWinProbability() / 100;
        if (winProb <= 0) return "0.00";

        const multiplier = 0.99 / winProb; // 99% RTP (1% house edge)
        return (betAmount * multiplier).toFixed(2);
    };

    // Check if the last roll was a win
    const isWin = (): boolean => {
        if (lastRoll === null) return false;

        if (betType === "under") {
            return lastRoll < targetNumber;
        } else {
            return lastRoll > targetNumber;
        }
    };

    // Calculate winning amount - NEW FUNCTION
    const calculateWinAmount = (): number => {
        if (lastRoll === null) return 0;

        if (isWin()) {
            // Player wins: return the payout amount minus the bet (net profit)
            const payout = parseFloat(calculatePayout());
            console.log("payout", payout);
            return payout - betAmount; // Net profit
        } else {
            // Player loses: return the bet amount (what they lost)
            console.log("betAmount", betAmount);
            return betAmount;
        }
    };

    // Alternative: Calculate total payout (including original bet) - OPTIONAL
    const calculateTotalPayout = (): number => {
        if (lastRoll === null || !isWin()) return 0;
        return parseFloat(calculatePayout());
    };

    // Validate if bet is placeable
    const isBetValid = (): boolean => {
        return targetNumber >= 2 && targetNumber <= 98 && calculateWinProbability() > 0;
    };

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
                    <DiceControls
                        betAmount={betAmount}
                        setBetAmount={setBetAmount}
                        targetNumber={targetNumber}
                        setTargetNumber={setTargetNumber}
                        betType={betType}
                        setBetType={setBetType}
                        isPlaying={isPlaying}
                        onRollDice={handleRollDice}
                        calculateWinProbability={calculateWinProbability}
                        calculatePayout={calculatePayout}
                    />

                    {/* Main Game Area */}
                    <div className="flex-1">
                        <DiceGameArea betAmount={betAmount} targetNumber={targetNumber} betType={betType} lastRoll={lastRoll} isPlaying={isPlaying} isWin={isWin()} calculateWinProbability={calculateWinProbability} winAmount={calculateWinAmount()} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DicePage;
