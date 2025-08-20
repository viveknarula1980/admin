"use client";
import { useState } from "react";
import WalletSelectPopup from "./WalletSelectPopup";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletName } from "@solana/wallet-adapter-base";

interface ConnectStepProps {
    onWalletSelect: (walletName: string) => void;
}

const ConnectStep = ({ onWalletSelect }: ConnectStepProps) => {
    const [showWalletSelectPopup, setShowWalletSelectPopup] = useState(false);
    const [isTermsAccepted, setIsTermsAccepted] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const { wallets, select } = useWallet();

    const redirectToPhantomBrowser = () => {
        const currentUrl = window.location.href;
        const encodedUrl = encodeURIComponent(currentUrl);
        const originRef = encodeURIComponent(window.location.origin);
        const phantomBrowserUrl = `https://phantom.app/ul/browse/${encodedUrl}?ref=${originRef}`;
        window.location.href = phantomBrowserUrl;
    };

    const handleWalletSelection = async (walletName: string) => {
        const isInPhantomBrowser = navigator.userAgent.includes("Phantom"); // Detect Phantom's in-app browser
        if (isMobile && !isInPhantomBrowser) {
            redirectToPhantomBrowser();
            return;
        } else {
            const matchedWallet = wallets.find((w) => w.adapter.name === walletName);
            if (!matchedWallet?.adapter) {
                console.error(`${walletName} wallet not found`);
                return;
            }

            if (matchedWallet.adapter.readyState !== "Installed") {
                alert(`${walletName} wallet not installed`);
                return;
            }

            try {
                setIsConnecting(true);
                select(walletName as WalletName);
                await new Promise((res) => setTimeout(res, 100));
                await matchedWallet.adapter.connect();
                onWalletSelect(walletName);
                setShowWalletSelectPopup(false);
            } catch (error) {
                console.error("Wallet connection failed:", error);
                alert("Failed to connect wallet. Please try again.");
            } finally {
                setIsConnecting(false);
            }
        }
    };

    return (
        <div className="h-full">
            <div className="flex flex-col md:flex-row gap-6 h-full">
                <div className="md:w-1/2 flex justify-center items-center">
                    <div className="w-full h-[200px] md:h-full flex justify-center">
                        <div className="w-full h-full glass-dark rounded-2xl flex items-center justify-center border border-purple/30">
                            <div className="text-center">
                                <div className="text-4xl md:text-6xl mb-2">🔗</div>
                                <div className="text-soft text-sm">Wallet Connect Image</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:w-1/2 flex flex-col gap-4 justify-center items-start">
                    <h2 className="text-2xl md:text-4xl font-bold text-light mb-2">Connect Wallet & Continue</h2>
                    <div className="mb-4 md:mb-6 flex items-center gap-3 text-left">
                        <div className="mt-1">
                            <input type="checkbox" id="terms-checkbox" checked={isTermsAccepted} onChange={(e) => setIsTermsAccepted(e.target.checked)} className="w-5 h-5 accent-neon-pink cursor-pointer" />
                        </div>
                        <div className="text-sm text-soft">
                            I confirm that I have read, understood, and that I accept the <span className="text-neon-pink underline cursor-pointer hover:text-neon-pink/80">Terms of Service</span>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowWalletSelectPopup(true)}
                        disabled={!isTermsAccepted || isConnecting}
                        className={`w-full h-12 md:h-16 py-3 md:py-4 rounded-xl font-semibold text-base md:text-lg text-center transition-all ${isTermsAccepted && !isConnecting ? "bg-neon-pink text-light hover:bg-neon-pink/90 cursor-pointer" : "bg-neon-pink/50 text-gray-400 cursor-not-allowed"}`}
                    >
                        <span className="text-base md:text-lg">{isConnecting ? "Connecting..." : "Connect"}</span>
                    </button>
                </div>
            </div>

            <WalletSelectPopup isOpen={showWalletSelectPopup} onClose={() => setShowWalletSelectPopup(false)} onSelect={handleWalletSelection} isConnecting={isConnecting} />
        </div>
    );
};

export default ConnectStep;
