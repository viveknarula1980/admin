"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { WalletMinimal, LogOut } from "lucide-react";
import WalletConnectPopup from "../wallet-connect/WalletConnectPopup";
import CrestDropdown from "./CrestDropdown";
import { useWallet } from "@solana/wallet-adapter-react";

const Navbar = () => {
    const [activeTab, setActiveTab] = useState("");
    const [isWalletPopupOpen, setIsWalletPopupOpen] = useState(false);
    const { connected, publicKey, disconnect, connect } = useWallet();

    return (
        <nav className="p-4 bg-background flex justify-center fixed w-full z-50">
            <div className="p-2 px-3 glass w-full max-w-[1440px] rounded-2xl flex gap-4 md:gap-8 items-center justify-between border border-purple/20 relative">
                {/* Decorative spots */}
                <div className="absolute -top-10 left-10 w-32 h-32 bg-neon-pink/5 rounded-full filter blur-3xl"></div>
                <div className="absolute -bottom-10 right-10 w-40 h-40 bg-purple/5 rounded-full filter blur-3xl"></div>

                {/* Logo and Title */}
                <Link href="/" className="flex items-center justify-center gap-2 relative z-10">
                    <span className="text-neon-pink text-2xl md:text-3xl">🪙</span>
                    <span className="gradient-text font-bold text-2xl md:text-3xl tracking-wide">Flipverse</span>
                </Link>

                {/* Navigation Links - Hidden on mobile, visible on md and up */}
                <div className="hidden md:flex w-full gap-2 relative z-10">
                    <NavLink href="/slots" icon="🎰" label="Slots" isActive={activeTab === "slots"} onClick={() => setActiveTab("slots")} />
                    <NavLink href="/classics" icon="🎮" label="Classics" isActive={activeTab === "classics"} onClick={() => setActiveTab("classics")} />
                </div>

                {/* Wallet Button */}
                {connected && publicKey ? (
                    <div className="relative z-10 flex gap-2 items-center">
                        <div className="flex gap-2 items-center w-28 sm:w-40 h-12 bg-purple/20 text-light px-4 md:px-6 py-2 rounded-xl border border-purple/30">
                            <WalletMinimal size={20} className="hidden md:block" />
                            <span className="hidden sm:block">
                                {publicKey.toString().slice(0, 4)}...{publicKey.toString().slice(-4)}
                            </span>
                            <span className="block sm:hidden">Connected</span>
                        </div>

                        {/* Crest Dropdown */}
                        <CrestDropdown balance={1234} />

                        {/* <button onClick={disconnect} className="flex items-center justify-center bg-red-500/20 hover:bg-red-500/30 text-red-400 h-12 w-20 p-2 rounded-xl transition-all duration-300 border border-red-500/30" title="Disconnect Wallet">
                            <LogOut size={20} />
                        </button> */}
                    </div>
                ) : (
                    <button onClick={() => setIsWalletPopupOpen(true)} className="relative z-10 flex gap-2 items-center bg-neon-pink text-light px-4 md:px-6 py-2 rounded-xl font-medium transition-all duration-300 hover:bg-neon-pink/80 hover:cursor-pointer">
                        <WalletMinimal size={20} className="hidden md:block" />
                        <span>Connect</span>
                    </button>
                )}
            </div>

            {/* Wallet Connect Popup */}
            <WalletConnectPopup isOpen={isWalletPopupOpen} onClose={() => setIsWalletPopupOpen(false)} />
        </nav>
    );
};

interface NavLinkProps {
    href: string;
    icon: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
}

const NavLink = ({ href, icon, label, isActive, onClick }: NavLinkProps) => {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`relative group flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all duration-300
        ${isActive ? "glass-dark border border-purple/30" : "text-soft hover:bg-soft/10 hover:text-light"}`}
        >
            <span className="text-3xl">{icon}</span>
            <span className="text-xl font-medium">{label}</span>
        </Link>
    );
};

export default Navbar;
