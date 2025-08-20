import React from "react";

interface DiceControlsProps {
    // Bet Controls
    betAmount: number;
    setBetAmount: (amount: number) => void;

    // Game Configuration
    targetNumber: number;
    setTargetNumber: (number: number) => void;
    betType: "under" | "over";
    setBetType: (type: "under" | "over") => void;

    // Game State
    isPlaying: boolean;
    onRollDice: () => void;

    // Calculation functions
    calculateWinProbability: () => number;
    calculatePayout: () => string;
}

const DiceControls: React.FC<DiceControlsProps> = ({ betAmount, setBetAmount, targetNumber, setTargetNumber, betType, setBetType, isPlaying, onRollDice, calculateWinProbability, calculatePayout }) => {
    // Calculate multiplier based on win probability
    const calculateMultiplier = () => {
        const winChance = calculateWinProbability();
        return winChance > 0 ? (99 / winChance).toFixed(4) : "1.0000";
    };

    const handleTargetNumberChange = (value: string) => {
        const num = parseFloat(value);
        if (!isNaN(num) && num >= 1 && num <= 99) {
            setTargetNumber(num);
        }
    };

    const multiplier = calculateMultiplier();
    const winChance = calculateWinProbability();

    return (
        <div className="lg:w-72">
            {/* All Controls in Single Container */}
            <div className="glass rounded-xl p-4 border border-purple/20 space-y-4">
                {/* Bet Amount */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <span className="text-soft text-sm">$</span>
                        <input
                            type="number"
                            value={betAmount}
                            onChange={(e) => setBetAmount(Number(e.target.value))}
                            className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-light focus:border-neon-pink focus:outline-none"
                            min="0.01"
                            step="0.01"
                            disabled={isPlaying}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setBetAmount(Math.max(0.01, betAmount / 2))} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            ÷2
                        </button>
                        <button onClick={() => setBetAmount(betAmount * 2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            ×2
                        </button>
                    </div>
                </div>

                {/* Bet Type Selection */}
                <div className="space-y-3">
                    <span className="text-soft text-sm">Roll Type</span>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => setBetType("under")}
                            disabled={isPlaying}
                            className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all disabled:opacity-50 ${betType === "under" ? "bg-neon-pink text-light shadow-glow" : "bg-background-secondary border-purple/30 text-soft hover:border-purple/50"}`}
                        >
                            Roll Under
                        </button>
                        <button
                            onClick={() => setBetType("over")}
                            disabled={isPlaying}
                            className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all disabled:opacity-50 ${betType === "over" ? "bg-neon-pink text-light shadow-glow" : "bg-background-secondary border-purple/30 text-soft hover:border-purple/50"}`}
                        >
                            Roll Over
                        </button>
                    </div>
                </div>

                {/* Target Number */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Target Number</span>
                        <span className="text-light font-bold">{targetNumber}</span>
                    </div>
                    <input
                        type="number"
                        value={targetNumber}
                        onChange={(e) => handleTargetNumberChange(e.target.value)}
                        className="w-full bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-light focus:border-neon-pink focus:outline-none text-center"
                        min="1"
                        max="99"
                        step="0.01"
                        disabled={isPlaying}
                    />
                    <div className="text-xs text-soft text-center">{betType === "under" ? `Win if dice rolls 1-${Math.floor(targetNumber - 1)}` : `Win if dice rolls ${Math.ceil(targetNumber + 1)}-100`}</div>
                </div>

                {/* Game Stats */}
                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <span className="text-soft text-xs">Multiplier</span>
                            <div className="bg-background-secondary rounded-lg px-3 py-2 border border-purple/30">
                                <span className="text-light font-bold">{multiplier}×</span>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <span className="text-soft text-xs">Win Chance</span>
                            <div className="bg-background-secondary rounded-lg px-3 py-2 border border-purple/30">
                                <span className="text-light font-bold">{winChance.toFixed(2)}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Game Control Button */}
                <button onClick={onRollDice} className="w-full bg-neon-pink text-light px-4 py-3 rounded-xl font-bold text-base hover:shadow-glow disabled:opacity-50" disabled={isPlaying || targetNumber < 1 || targetNumber > 99}>
                    {isPlaying ? "Rolling..." : "Roll Dice"}
                </button>
            </div>
        </div>
    );
};

export default DiceControls;
