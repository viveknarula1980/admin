import React from "react";

interface CrashControlsProps {
    // Bet Controls
    betAmount: number;
    setBetAmount: (amount: number) => void;

    // Multiplier Controls
    multiplier: number;
    setMultiplier: (multiplier: number) => void;

    // Auto Mode Controls
    autoMode: boolean;
    setAutoMode: (autoMode: boolean) => void;

    // Game State
    isPlaying: boolean;
    onStartGame: () => void;
    onCashOut: () => void;
    onStopAuto: () => void;
    currentMultiplier?: number;
}

const CrashControls: React.FC<CrashControlsProps> = ({ betAmount, setBetAmount, multiplier, setMultiplier, autoMode, setAutoMode, isPlaying, onStartGame, onCashOut, onStopAuto, currentMultiplier }) => {
    const cashoutLabel = currentMultiplier ? `Cash Out (${currentMultiplier.toFixed(2)}x)` : `Cash Out (${multiplier}x)`;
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
                            disabled={isPlaying && autoMode}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setBetAmount(betAmount / 2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying && autoMode}>
                            ÷2
                        </button>
                        <button onClick={() => setBetAmount(betAmount * 2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors disabled:opacity-50" disabled={isPlaying && autoMode}>
                            ×2
                        </button>
                    </div>
                </div>

                {/* Auto Mode Toggle */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-soft text-sm">Auto Mode</span>
                        <button onClick={() => setAutoMode(!autoMode)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${autoMode ? "bg-neon-pink" : "bg-background-secondary border border-purple/30"}`} disabled={isPlaying}>
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${autoMode ? "translate-x-6" : "translate-x-1"}`} />
                        </button>
                    </div>
                    {autoMode && (
                        <>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={multiplier}
                                    onChange={(e) => setMultiplier(Number(e.target.value))}
                                    className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-light focus:border-neon-pink focus:outline-none disabled:opacity-50"
                                    min="1.01"
                                    step="0.01"
                                    disabled={isPlaying && autoMode}
                                />
                                <span className="text-soft text-sm">x</span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setMultiplier(1.5)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors text-sm disabled:opacity-50" disabled={isPlaying && autoMode}>
                                    1.5x
                                </button>
                                <button onClick={() => setMultiplier(2)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors text-sm disabled:opacity-50" disabled={isPlaying && autoMode}>
                                    2x
                                </button>
                                <button onClick={() => setMultiplier(5)} className="flex-1 bg-background-secondary border border-purple/30 rounded-lg px-3 py-2 text-soft hover:border-purple/50 transition-colors text-sm disabled:opacity-50" disabled={isPlaying && autoMode}>
                                    5x
                                </button>
                            </div>
                            <div className="text-xs text-soft">Auto-multiplies bet amount on loss</div>
                        </>
                    )}
                </div>

                {/* Game Control Buttons */}
                {!isPlaying ? (
                    <button onClick={onStartGame} className="w-full bg-neon-pink hover:bg-neon-pink/80 hover:cursor-pointer text-light px-4 py-3 rounded-xl font-bold text-base">
                        {autoMode ? "Start Auto Betting" : "Place Bet"}
                    </button>
                ) : (
                    <div className="space-y-2">
                        <button className="w-full bg-purple hover:bg-purple/80 hover:cursor-pointer text-light px-4 py-3 rounded-xl font-bold text-base" onClick={onCashOut}>
                            {cashoutLabel}
                        </button>
                        {autoMode && (
                            <button onClick={onStopAuto} className="w-full bg-gradient-to-r from-red-500 to-red-600 text-light px-4 py-3 rounded-xl font-bold text-base hover:shadow-glow transition-all duration-300">
                                Stop Auto Betting
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CrashControls;
