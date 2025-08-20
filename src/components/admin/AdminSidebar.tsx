"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "@/contexts/AdminContext";

const sidebarItems = [
    {
        name: "Dashboard",
        href: "/admin/dashboard",
        icon: "📊",
    },
    {
        name: "Users",
        href: "/admin/users",
        icon: "👥",
    },
    {
        name: "Games",
        href: "/admin/games",
        icon: "🎮",
    },
    {
        name: "Transactions",
        href: "/admin/transactions",
        icon: "💰",
    },
    {
        name: "Settings",
        href: "/admin/settings",
        icon: "⚙️",
    },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const { logout } = useAdmin();

    return (
        <div className="w-64 glass h-screen sticky top-0 flex flex-col">
            <div className="p-6 flex-1 flex flex-col">
                <h1 className="text-2xl font-bold text-white mb-8">Admin Panel</h1>

                <nav className="space-y-2 flex-1">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center space-x-3 px-4 py-3 rounded-xl border transition-all duration-300 ${
                                    isActive ? "bg-neon-pink/20 text-neon-pink border-neon-pink/30 scale-[1.02]" : "text-gray-300 hover:bg-card/40 hover:text-white hover:scale-[1.02] border-transparent hover:border-border/30"
                                }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className="font-medium">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="pt-8">
                    <button onClick={logout} className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-all duration-300 w-full hover:scale-[1.02] border border-transparent hover:border-red-500/30">
                        <span className="text-xl">🚪</span>
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
