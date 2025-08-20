import React from "react";

interface CoinflipControlsProps {
    // Bet Controls
    betAmount: number;
    setBetAmount: (amount: number) => void;
    
    // Side Selection
    pickedSide: string;
    setPickedSide: (side: string) => void;
    
    // Game State
    isPlaying: boolean;
    onStartGame: () => void;
    onCashOut: () => void;
    
    // Coin Controls
    numberOfCoins: number;
    setNumberOfCoins: (count: number) => void;
    minimumToWin: number;
    setMinimumToWin: (count: number) => void;
}

const CoinflipControls: React.FC<CoinflipControlsProps> = ({
    betAmount,
    setBetAmount,
    pickedSide,
    setPickedSide,
    isPlaying,
    onStartGame,
    onCashOut,
    numberOfCoins,
    setNumberOfCoins,
    minimumToWin,
    setMinimumToWin
}) => {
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
                        <button 
                            onClick={() => setBetAmount(betAmount / 2)} 
                            className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" 
                            disabled={isPlaying}
                        >
                            ÷2
                        </button>
                        <button 
                            onClick={() => setBetAmount(betAmount * 2)} 
                            className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" 
                            disabled={isPlaying}
                        >
                            ×2
                        </button>
                    </div>
                </div>

                {/* Side Selection */}
                <div className="space-y-3">
                    <span className="text-soft text-sm">Pick Side</span>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => setPickedSide("heads")}
                            className={`p-3 rounded-lg font-medium transition-all flex flex-col items-center gap-2 ${
                                pickedSide === "heads" 
                                    ? "bg-neon-pink text-light shadow-glow" 
                                    : "bg-background-secondary border border-purple/30 text-soft hover:border-purple/50"
                            }`}
                            disabled={isPlaying}
                        >
                            <span className="text-xl">🪙</span>
                            <span className="text-sm">Heads</span>
                        </button>
                        <button
                            onClick={() => setPickedSide("tails")}
                            className={`p-3 rounded-lg font-medium transition-all flex flex-col items-center gap-2 ${
                                pickedSide === "tails" 
                                    ? "bg-neon-pink text-light shadow-glow" 
                                    : "bg-background-secondary border border-purple/30 text-soft hover:border-purple/50"
                            }`}
                            disabled={isPlaying}
                        >
                            <span className="text-xl">🔄</span>
                            <span className="text-sm">Tails</span>
                        </button>
                    </div>
                </div>

                {/* Number of Coins Control */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Number of Coins</span>
                        <span className="text-light font-bold">{numberOfCoins}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => setNumberOfCoins(Math.max(1, numberOfCoins - 1))} 
                            className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" 
                            disabled={isPlaying}
                        >
                            -
                        </button>
                        <div className="flex-1 px-2">
                            <input 
                                type="range" 
                                min="1" 
                                max="10" 
                                value={numberOfCoins} 
                                onChange={(e) => setNumberOfCoins(Number(e.target.value))} 
                                className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer slider" 
                                disabled={isPlaying} 
                            />
                        </div>
                        <button 
                            onClick={() => setNumberOfCoins(Math.min(10, numberOfCoins + 1))} 
                            className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" 
                            disabled={isPlaying}
                        >
                            +
                        </button>
                    </div>
                    <div className="text-xs text-soft text-center">Max: 10 coins</div>
                </div>

                {/* Minimum to Win Control */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Min {pickedSide} to Win</span>
                        <span className="text-light font-bold">{minimumToWin}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => setMinimumToWin(Math.max(1, minimumToWin - 1))} 
                            className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" 
                            disabled={isPlaying}
                        >
                            -
                        </button>
                        <div className="flex-1 px-2">
                            <input 
                                type="range" 
                                min="1" 
                                max={numberOfCoins} 
                                value={minimumToWin} 
                                onChange={(e) => setMinimumToWin(Number(e.target.value))} 
                                className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer slider" 
                                disabled={isPlaying} 
                            />
                        </div>
                        <button 
                            onClick={() => setMinimumToWin(Math.min(numberOfCoins, minimumToWin + 1))} 
                            className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" 
                            disabled={isPlaying}
                        >
                            +
                        </button>
                    </div>
                    <div className="text-xs text-soft text-center">
                        Need {minimumToWin} out of {numberOfCoins} {pickedSide} to win
                    </div>
                </div>

                {/* Game Control Button */}
                {isPlaying ? (
                    <button 
                        onClick={onCashOut} 
                        className="w-full bg-purple text-light px-4 py-3 rounded-xl font-bold text-base hover:shadow-glow"
                    >
                        Cash Out
                    </button>
                ) : (
                    <button 
                        onClick={onStartGame} 
                        className="w-full bg-neon-pink text-light px-4 py-3 rounded-xl font-bold text-base hover:shadow-glow"
                    >
                        Flip Coin{numberOfCoins > 1 ? "s" : ""}
                    </button>
                )}
            </div>
            
            {/* Slider Styles */}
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

export default CoinflipControls;
