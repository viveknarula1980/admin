"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SlotsControls from "@/components/slots/SlotsControls";
import SlotsGameArea from "@/components/slots/SlotsGameArea";

const SYMBOLS = ["🍒", "🍋", "🍊", "🍇", "⭐", "💎", "🍎", "🍓", "7️⃣"] as const;
type SlotSymbol = (typeof SYMBOLS)[number];

const createRandomGrid = (): SlotSymbol[] => {
    // 3 rows x 5 cols = 15 cells
    return Array.from({ length: 15 }, () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
};

const calculateWin = (grid: SlotSymbol[], betAmount: number, jackpotAmount: number): number => {
    // Simple rule: if any 3 consecutive symbols on the middle row match, win = 5x bet
    // If all 5 in middle row match, jackpot
    // Middle row indices across 5 columns are [5,6,7,8,9]
    const middle = [grid[5], grid[6], grid[7], grid[8], grid[9]];
    const allFiveSame = middle.every((s) => s === middle[0]);
    if (allFiveSame) {
        return jackpotAmount;
    }
    for (let i = 0; i <= 2; i += 1) {
        const s0 = middle[i];
        if (s0 === middle[i + 1] && s0 === middle[i + 2]) {
            return betAmount * 5;
        }
    }
    // Small chance random wild win 2x for 💎 anywhere on middle row
    if (middle.includes("💎")) {
        return betAmount * 2;
    }
    return 0;
};

const SlotsPage = () => {
    const router = useRouter();
    const [betAmount, setBetAmount] = useState(1);
    const [autoSpin, setAutoSpin] = useState(false);
    const [autoSpinCount, setAutoSpinCount] = useState(10);
    const [isPlaying, setIsPlaying] = useState(false);
    const [lastWin, setLastWin] = useState(0);
    const [balance, setBalance] = useState(1000);
    // Use deterministic initial grid to avoid SSR/CSR mismatch; randomize on mount
    const [grid, setGrid] = useState<SlotSymbol[]>(() => Array.from({ length: 15 }, () => SYMBOLS[0]));
    const [spinsLeft, setSpinsLeft] = useState(0);

    const animationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const spinTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const autoSpinRef = useRef(autoSpin);
    const spinsLeftRef = useRef(spinsLeft);

    // Update refs when state changes
    useEffect(() => {
        autoSpinRef.current = autoSpin;
    }, [autoSpin]);

    useEffect(() => {
        spinsLeftRef.current = spinsLeft;
    }, [spinsLeft]);

    // Provably fair placeholders (to be replaced by backend integration)
    type ProvablyFair = { serverSeedHash: string; clientSeed: string; nonce: number };
    const [provablyFair, setProvablyFair] = useState<ProvablyFair>({
        serverSeedHash: "",
        clientSeed: "local-client-seed",
        nonce: 0,
    });

    const cleanupTimers = () => {
        if (animationIntervalRef.current) {
            clearInterval(animationIntervalRef.current);
            animationIntervalRef.current = null;
        }
        if (spinTimeoutRef.current) {
            clearTimeout(spinTimeoutRef.current);
            spinTimeoutRef.current = null;
        }
    };

    const spinOnce = useCallback(() => {
        if (isPlaying) return;
        if (balance < betAmount) {
            // Not enough balance to spin
            setAutoSpin(false);
            setSpinsLeft(0);
            return;
        }
        setIsPlaying(true);
        setBalance((b) => b - betAmount);

        // Start rapid symbol cycling to simulate spinning
        cleanupTimers();
        animationIntervalRef.current = setInterval(() => {
            setGrid(createRandomGrid());
        }, 80);

        const SPIN_DURATION_MS = 1600;
        spinTimeoutRef.current = setTimeout(() => {
            // Stop animation and resolve final grid
            if (animationIntervalRef.current) {
                clearInterval(animationIntervalRef.current);
                animationIntervalRef.current = null;
            }
            const finalGrid = createRandomGrid();
            setGrid(finalGrid);
            const jackpotAmount = betAmount * 1000;
            const winAmount = calculateWin(finalGrid, betAmount, jackpotAmount);
            setLastWin(winAmount);
            if (winAmount > 0) {
                setBalance((b) => b + winAmount);
            }
            // Update provably fair placeholders
            setProvablyFair((pf) => ({
                serverSeedHash: Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10),
                clientSeed: pf.clientSeed,
                nonce: pf.nonce + 1,
            }));
            setIsPlaying(false);

            // Chain next auto spin if enabled
            if (autoSpinRef.current && spinsLeftRef.current > 0) {
                setSpinsLeft((n) => n - 1);
                // Queue next spin after a short delay
                spinTimeoutRef.current = setTimeout(() => {
                    // Use refs to check current state, not stale closure values
                    if (autoSpinRef.current && spinsLeftRef.current > 0) {
                        spinOnce();
                    } else {
                        setAutoSpin(false);
                    }
                }, 300);
            } else if (autoSpinRef.current) {
                setAutoSpin(false);
            }
        }, SPIN_DURATION_MS);
    }, [autoSpin, balance, betAmount, isPlaying, spinsLeft]);

    const onSpin = () => {
        setAutoSpin(false);
        setSpinsLeft(0);
        spinOnce();
    };

    const onAutoSpin = () => {
        if (isPlaying || balance < betAmount) {
            // if already spinning, ignore; if insufficient balance, do nothing
            if (balance < betAmount) return;
        }
        setAutoSpin(true);
        setSpinsLeft(autoSpinCount);
        // First spin triggers immediately
        spinOnce();
    };

    const stopAutoSpin = () => {
        setAutoSpin(false);
        setSpinsLeft(0);
        // Don't clear timers immediately - let current spin complete
        // Only clear the next auto spin timeout, not the current spin animation
        if (spinTimeoutRef.current) {
            clearTimeout(spinTimeoutRef.current);
            spinTimeoutRef.current = null;
        }
    };

    useEffect(() => {
        // Randomize initial grid client-side only to avoid hydration issues
        setGrid(createRandomGrid());
        return () => {
            cleanupTimers();
        };
    }, []);

    // Calculate potential jackpot
    const jackpotAmount = betAmount * 1000; // Example jackpot multiplier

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
                    <SlotsControls betAmount={betAmount} setBetAmount={setBetAmount} autoSpinCount={autoSpinCount} setAutoSpinCount={setAutoSpinCount} isPlaying={isPlaying} onSpin={onSpin} onAutoSpin={onAutoSpin} autoSpin={autoSpin} onStopAutoSpin={stopAutoSpin} />

                    {/* Main Game Area */}
                    <div className="flex-1">
                        <SlotsGameArea
                            betAmount={betAmount}
                            jackpotAmount={jackpotAmount}
                            lastWin={lastWin}
                            autoSpin={autoSpin}
                            autoSpinCount={spinsLeft > 0 && autoSpin ? spinsLeft : autoSpinCount}
                            symbolsGrid={grid}
                            isPlaying={isPlaying}
                            balance={balance}
                            serverSeedHash={provablyFair.serverSeedHash}
                            clientSeed={provablyFair.clientSeed}
                            nonce={provablyFair.nonce}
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

export default SlotsPage;
