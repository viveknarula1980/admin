"use client";
import { useState, useRef, useEffect } from "react";
import { Crown, ChevronDown, X } from "lucide-react";

interface CrestDropdownProps {
    balance?: number;
}

const CrestDropdown = ({ balance = 1234 }: CrestDropdownProps) => {
    const [isCrestDropdownOpen, setIsCrestDropdownOpen] = useState(false);
    const crestDropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (crestDropdownRef.current && !crestDropdownRef.current.contains(event.target as Node)) {
                setIsCrestDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleClaim = (type: string) => {
        console.log(`Claiming ${type}`);
        // Add claim logic here
    };

    return (
        <div className="relative" ref={crestDropdownRef}>
            <button onClick={() => setIsCrestDropdownOpen(!isCrestDropdownOpen)} className="flex items-center gap-1 bg-purple/20 hover:bg-purple/30 text-light h-12 px-4 py-2 rounded-xl transition-all duration-300 border border-purple/30">
                <Crown size={20} className="text-neon-pink" />
                <ChevronDown size={16} className={`transition-transform duration-300 ${isCrestDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {isCrestDropdownOpen && (
                <div className="fixed md:absolute right-2 md:-right-3 left-0 md:left-auto top-20 md:top-16 w-full md:w-[400px] max-w-[100vw] px-3 md:px-4 py-3 md:py-4 rounded-xl border border-soft/10 bg-[#17132d] backdrop-blur-md drop-shadow-2xl z-50">
                    <div className="py-2 border-b border-purple/30">
                        <p className="text-sm text-light font-medium">Your Crests</p>
                        <p className="text-xs text-soft">Balance: {balance.toLocaleString()}</p>
                    </div>
                    {/* <X size={18} className="absolute top-2 right-2 text-light hover:text-neon-pink cursor-pointer" onClick={() => setIsCrestDropdownOpen(false)} /> */}
                    <div className="flex flex-col gap-3 md:gap-4 mt-2">
                        {/* Reloads Section */}
                        <div className="flex flex-col gap-1">
                            <div className="px-2 md:px-4 py-1 md:py-2">
                                <h4 className="text-sm md:text-md text-light">Reloads</h4>
                            </div>
                            <div className="w-full text-left px-3 md:px-4 py-3 md:py-2 text-soft hover:text-light bg-background-secondary/50 rounded-xl transition-colors duration-200">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 md:gap-3">
                                    <div>
                                        <h4 className="text-sm md:text-md text-light">Daily Reload</h4>
                                    </div>
                                    <button onClick={() => handleClaim("Daily Reload")} className="text-sm md:text-md text-light py-2 md:py-3 px-4 md:px-8 bg-neon-pink hover:bg-neon-pink/80 rounded-xl transition-colors duration-200 w-full sm:w-auto">
                                        Claim
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Bonuses Section */}
                        <div className="flex flex-col gap-1">
                            <div className="px-2 md:px-4 py-1 md:py-2">
                                <h4 className="text-sm md:text-md text-light">Bonuses</h4>
                            </div>
                            <div className="flex flex-col gap-2 md:gap-4">
                                <div className="w-full text-left px-3 md:px-4 py-3 md:py-2 text-soft hover:text-light bg-background-secondary/50 rounded-xl transition-colors duration-200">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 md:gap-3">
                                        <div>
                                            <h4 className="text-sm md:text-md text-light">RakeBack</h4>
                                        </div>
                                        <button onClick={() => handleClaim("RakeBack")} className="text-sm md:text-md text-light py-2 md:py-3 px-4 md:px-8 bg-neon-pink hover:bg-neon-pink/80 rounded-xl transition-colors duration-200 w-full sm:w-auto">
                                            Claim
                                        </button>
                                    </div>
                                </div>
                                <div className="w-full text-left px-3 md:px-4 py-3 md:py-2 text-soft hover:text-light bg-background-secondary/50 rounded-xl transition-colors duration-200">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 md:gap-3">
                                        <div>
                                            <h4 className="text-sm md:text-md text-light">Weekly Bonus</h4>
                                        </div>
                                        <button onClick={() => handleClaim("Weekly Bonus")} className="text-sm md:text-md text-light py-2 md:py-3 px-4 md:px-8 bg-neon-pink hover:bg-neon-pink/80 rounded-xl transition-colors duration-200 w-full sm:w-auto">
                                            Claim
                                        </button>
                                    </div>
                                </div>
                                <div className="w-full text-left px-3 md:px-4 py-3 md:py-2 text-soft hover:text-light bg-background-secondary/50 rounded-xl transition-colors duration-200">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 md:gap-3">
                                        <div>
                                            <h4 className="text-sm md:text-md text-light">Monthly Bonus</h4>
                                        </div>
                                        <button onClick={() => handleClaim("Monthly Bonus")} className="text-sm md:text-md text-light py-2 md:py-3 px-4 md:px-8 bg-neon-pink hover:bg-neon-pink/80 rounded-xl transition-colors duration-200 w-full sm:w-auto">
                                            Claim
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Gems Section */}
                        <div className="flex flex-col gap-1">
                            <div className="px-2 md:px-4 py-1 md:py-2">
                                <h4 className="text-sm md:text-md text-light">Gems</h4>
                            </div>
                            <div className="w-full text-left px-3 md:px-4 py-3 md:py-2 text-soft hover:text-light bg-background-secondary/50 rounded-xl transition-colors duration-200">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 md:gap-3">
                                    <div>
                                        <h4 className="text-sm md:text-md text-light">Gem Boost</h4>
                                    </div>
                                    <button onClick={() => handleClaim("Gem Boost")} className="text-sm md:text-md text-light py-2 md:py-3 px-4 md:px-8 bg-neon-pink hover:bg-neon-pink/80 rounded-xl transition-colors duration-200 w-full sm:w-auto">
                                        Claim
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CrestDropdown;
