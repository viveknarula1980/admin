"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import MinesControls from "@/components/mines/MinesControls";
import MinesGameArea from "@/components/mines/MinesGameArea";

const MinesPage = () => {
    const router = useRouter();
    const [betAmount, setBetAmount] = useState(1);
    const [gridSize, setGridSize] = useState("5x5");
    const [minesCount, setMinesCount] = useState(1);
    const [isPlaying, setIsPlaying] = useState(false);

    // Calculate max mines based on grid size
    const getMaxMines = (size: string) => {
        const [rows, cols] = size.split("x").map(Number);
        return (rows * cols) - 1; // Max is grid size squared minus 1
    };

    const maxMines = getMaxMines(gridSize);

    const onStartGame = () => {
        setIsPlaying(true);
    };

    const onCashOut = () => {
        setIsPlaying(false);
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
                    <MinesControls
                        betAmount={betAmount}
                        setBetAmount={setBetAmount}
                        gridSize={gridSize}
                        setGridSize={setGridSize}
                        minesCount={minesCount}
                        setMinesCount={setMinesCount}
                        maxMines={maxMines}
                        getMaxMines={getMaxMines}
                        isPlaying={isPlaying}
                        onStartGame={onStartGame}
                        onCashOut={onCashOut}
                    />

                    {/* Main Game Area */}
                    <div className="flex-1">
                        <MinesGameArea
                            isPlaying={isPlaying}
                            gridSize={gridSize}
                            minesCount={minesCount}
                            betAmount={betAmount}
                            onGameEnd={(status) => {
                                // Don't set isPlaying to false immediately
                                // The game area will show the result overlay
                            }}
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

export default MinesPage;
