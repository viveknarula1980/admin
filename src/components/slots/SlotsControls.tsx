import React from "react";

interface SlotsControlsProps {
    betAmount: number;
    setBetAmount: (amount: number) => void;
    autoSpinCount: number;
    setAutoSpinCount: (count: number) => void;
    isPlaying: boolean;
    onSpin: () => void;
    onAutoSpin: () => void;
    autoSpin?: boolean;
    onStopAutoSpin?: () => void;
}

const SlotsControls: React.FC<SlotsControlsProps> = ({ betAmount, setBetAmount, autoSpinCount, setAutoSpinCount, isPlaying, onSpin, onAutoSpin, autoSpin, onStopAutoSpin }) => {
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
                        <button onClick={() => setBetAmount(betAmount / 2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            ÷2
                        </button>
                        <button onClick={() => setBetAmount(betAmount * 2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            ×2
                        </button>
                    </div>
                </div>

                {/* Auto Spin Count */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Auto Spin Count</span>
                        <span className="text-light font-bold">{autoSpinCount}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setAutoSpinCount(Math.max(5, autoSpinCount - 5))} className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            -
                        </button>
                        <div className="flex-1 px-2">
                            <input type="range" min="5" max="100" step="5" value={autoSpinCount} onChange={(e) => setAutoSpinCount(Number(e.target.value))} className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer slider" disabled={isPlaying} />
                        </div>
                        <button onClick={() => setAutoSpinCount(Math.min(100, autoSpinCount + 5))} className="w-8 h-8 bg-background-secondary border border-purple/30 rounded text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying}>
                            +
                        </button>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setAutoSpinCount(10)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors text-sm disabled:opacity-50" disabled={isPlaying}>
                            10
                        </button>
                        <button onClick={() => setAutoSpinCount(25)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors text-sm disabled:opacity-50" disabled={isPlaying}>
                            25
                        </button>
                        <button onClick={() => setAutoSpinCount(50)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors text-sm disabled:opacity-50" disabled={isPlaying}>
                            50
                        </button>
                    </div>
                </div>

                {/* Game Control Buttons */}
                <div className="space-y-2">
                    <button
                        onClick={onSpin}
                        className="w-full bg-neon-pink text-light px-4 py-3 rounded-xl font-bold text-base hover:shadow-glow transition-all duration-300 disabled:opacity-50"
                        disabled={isPlaying}
                    >
                        {isPlaying && !autoSpin ? "Spinning..." : "Spin"}
                    </button>
                    
                    {autoSpin && isPlaying ? (
                        <button
                            onClick={onStopAutoSpin}
                            className="w-full bg-purple text-light px-4 py-3 rounded-xl font-bold text-base hover:shadow-glow transition-all duration-300"
                        >
                            Stop Auto Spin
                        </button>
                    ) : (
                        <button
                            onClick={onAutoSpin}
                            className="w-full bg-purple text-light px-4 py-3 rounded-xl font-bold text-base hover:shadow-glow transition-all duration-300 disabled:opacity-50"
                            disabled={isPlaying}
                        >
                            Auto Spin ({autoSpinCount})
                        </button>
                    )}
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

export default SlotsControls;
