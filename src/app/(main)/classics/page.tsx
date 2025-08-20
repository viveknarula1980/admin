"use client";

import React, { useState } from "react";
import ClassicsHeader from "@/components/sections/classics/ClassicsHeader";
import ClassicsStats from "@/components/sections/classics/ClassicsStats";
import ClassicsGamesGrid from "@/components/sections/classics/ClassicsGamesGrid";
import ClassicsCallToAction from "@/components/sections/classics/ClassicsCallToAction";
import WalletConnectPopup from "@/components/wallet-connect/WalletConnectPopup";
import { GameCard } from "@/components/sections/classics/ClassicsGameCard";

const classicGames: GameCard[] = [
    {
        id: "coinflip",
        title: "Coin Flip",
        icon: "🪙",
        description: "Classic heads or tails with customizable odds and multiple coins",
        features: ["50/50 Odds", "Multi-Coin Mode", "Instant Results"],
        href: "/coinflip",
        isPopular: true,
    },
    {
        id: "crash",
        title: "Crash",
        icon: "🚀",
        description: "Watch the multiplier rise and cash out before it crashes",
        features: ["Real-time Multiplier", "Auto Cash Out", "Live Statistics"],
        href: "/crash",
        isNew: true,
    },
    {
        id: "mines",
        title: "Mines",
        icon: "💎",
        description: "Navigate the minefield and collect gems for massive payouts",
        features: ["Strategic Gameplay", "Risk vs Reward", "Progressive Multipliers"],
        href: "/mines",
    },
    {
        id: "plinko",
        title: "Plinko",
        icon: "🎯",
        description: "Drop balls through pegs and watch them land in prize slots",
        features: ["Physics-Based", "Multiple Risk Levels", "Satisfying Gameplay"],
        href: "/plinko",
    },
    {
        id: "dice",
        title: "Dice Roll",
        icon: "🎲",
        description: "Roll the dice and predict the outcome for instant wins",
        features: ["Customizable Range", "Quick Rounds", "High/Low Betting"],
        href: "/dice",
        isNew: true,
    },
    {
        id: "slots",
        title: "Slot Machine",
        icon: "🎰",
        description: "Spin the reels and hit the jackpot with classic slot action",
        features: ["Progressive Jackpots", "Auto Spin", "Bonus Features"],
        href: "/slots",
    },
];

const ClassicsPage = () => {
    const [isWalletPopupOpen, setIsWalletPopupOpen] = useState(false);

    const handleConnectWallet = () => {
        setIsWalletPopupOpen(true);
    };

    return (
        <>
            <div className="min-h-screen bg-background pt-24 pb-12 px-4">
                {/* Background decorative elements */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-20 left-10 w-64 h-64 bg-neon-pink/5 rounded-full filter blur-3xl"></div>
                    <div className="absolute top-40 right-20 w-80 h-80 bg-purple/5 rounded-full filter blur-3xl"></div>
                    <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-neon-pink/3 rounded-full filter blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <ClassicsHeader />
                    <ClassicsStats />
                    <ClassicsGamesGrid games={classicGames} />
                    <ClassicsCallToAction onConnectWallet={handleConnectWallet} />
                </div>
            </div>

            {/* Wallet Connect Popup */}
            {isWalletPopupOpen && (
                <WalletConnectPopup 
                    isOpen={isWalletPopupOpen} 
                    onClose={() => setIsWalletPopupOpen(false)} 
                />
            )}
        </>
    );
};

export default ClassicsPage;
