"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CoinflipControls from "@/components/coinflip/CoinflipControls";
import CoinflipGameArea from "@/components/coinflip/CoinflipGameArea";

const CoinflipPage = () => {
    const router = useRouter();
    const [betAmount, setBetAmount] = useState(1);
    const [pickedSide, setPickedSide] = useState("heads");
    const [numberOfCoins, setNumberOfCoins] = useState(1);
    const [minimumToWin, setMinimumToWin] = useState(1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isFlipping, setIsFlipping] = useState(false);
    const [gameResults, setGameResults] = useState<{
        results: ("heads" | "tails")[];
        isWin: boolean;
        winAmount: number;
        totalFlips: number;
    } | null>(null);

    // Handle number of coins change and adjust minimum to win accordingly
    const handleNumberOfCoinsChange = (newCoins: number) => {
        setNumberOfCoins(newCoins);
        // Ensure minimum to win doesn't exceed number of coins
        if (minimumToWin > newCoins) {
            setMinimumToWin(newCoins);
        }
    };

    // Reset game to start fresh
    const resetGame = () => {
        setGameResults(null);
        setIsPlaying(false);
        setIsFlipping(false);
    };

    const onStartGame = () => {
        setIsPlaying(true);
        setIsFlipping(true);
        setGameResults(null); // Clear previous results
    };

    const onCashOut = () => {
        setIsPlaying(false);
        setIsFlipping(false);
    };

    // Calculate win probability
    const calculateWinProbability = (): number => {
        if (numberOfCoins === 1) return 50;

        let probability = 0;
        for (let i = minimumToWin; i <= numberOfCoins; i++) {
            const combinations = factorial(numberOfCoins) / (factorial(i) * factorial(numberOfCoins - i));
            probability += combinations;
        }
        return (probability / Math.pow(2, numberOfCoins)) * 100;
    };

    const factorial = (n: number): number => {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    };

    const onFlipComplete = (results: ("heads" | "tails")[]) => {
        setIsFlipping(false);
        setIsPlaying(false);

        // Calculate if the player won based on minimum to win
        const matchingResults = results.filter((result) => result === pickedSide).length;
        const isWin = matchingResults >= minimumToWin;

        // Calculate win/loss amount
        let winAmount = 0;
        if (isWin) {
            // Calculate payout based on probability
            const winProb = calculateWinProbability() / 100;
            const multiplier = 0.95 / winProb; // 95% RTP (Return to Player)
            winAmount = betAmount * multiplier;
        } else {
            winAmount = betAmount; // Amount lost
        }

        // Set game results
        setGameResults({
            results,
            isWin,
            winAmount,
            totalFlips: results.length,
        });

        console.log("Flip results:", results);
        console.log("Player won:", isWin);
        console.log("Matching results:", matchingResults, "out of", results.length);
        console.log("Win amount:", winAmount);
    };

    // Calculate potential payout based on probability
    const calculatePayout = () => {
        const winProb = calculateWinProbability() / 100;
        const multiplier = 0.95 / winProb; // 95% RTP
        return (betAmount * multiplier).toFixed(2);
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
                    <CoinflipControls
                        betAmount={betAmount}
                        setBetAmount={setBetAmount}
                        pickedSide={pickedSide}
                        setPickedSide={setPickedSide}
                        isPlaying={isPlaying}
                        onStartGame={onStartGame}
                        onCashOut={onCashOut}
                        numberOfCoins={numberOfCoins}
                        setNumberOfCoins={handleNumberOfCoinsChange}
                        minimumToWin={minimumToWin}
                        setMinimumToWin={setMinimumToWin}
                    />

                    {/* Main Game Area */}
                    <div className="flex-1">
                        <CoinflipGameArea
                            betAmount={betAmount}
                            pickedSide={pickedSide}
                            numberOfCoins={numberOfCoins}
                            minimumToWin={minimumToWin}
                            calculateWinProbability={calculateWinProbability}
                            isFlipping={isFlipping}
                            onFlipComplete={onFlipComplete}
                            gameResults={gameResults}
                            onPlayAgain={resetGame}
                        />
                    </div>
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

export default CoinflipPage;
