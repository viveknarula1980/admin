"use client";

import { useEffect, useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/admin/stats`
        );
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const statsCards = stats
    ? [
        {
          title: "Total Users",
          value: stats.stats.totalUsers,
          change: "+0%", // optional, or compute trends if you want
          changeType: "positive" as const,
          icon: "👥",
        },
        {
          title: "Active Games",
          value: stats.stats.activeGames,
          change: "+0%",
          changeType: "positive" as const,
          icon: "🎮",
        },
        {
          title: "Total Volume",
          value: `${(stats.stats.totalVolume / 1e9).toFixed(2)} SOL`,
          change: "+0%",
          changeType: "positive" as const,
          icon: "💰",
        },
        {
          title: "Daily Revenue",
          value: `${(stats.stats.dailyRevenue / 1e9).toFixed(2)} SOL`,
          change: "+0%",
          changeType:
            stats.stats.dailyRevenue >= 0 ? "positive" : "negative",
          icon: "📈",
        },
      ]
    : [];

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />

      <div className="flex-1">
        <div className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-soft">Overview of your gaming platform</p>
          </div>

          {/* Stats Cards */}
          {loading ? (
            <p className="text-soft">Loading stats...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statsCards.map((stat, index) => (
                <div
                  key={index}
                  className="glass rounded-xl p-6 border border-soft/10"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-soft text-sm font-medium">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-light mt-2">
                        {stat.value}
                      </p>
                      <p
                        className={`text-sm mt-2 ${
                          stat.changeType === "positive"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {stat.change} from last month
                      </p>
                    </div>
                    <div className="text-3xl">{stat.icon}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="glass rounded-xl p-6 border border-soft/10">
              <h3 className="text-lg font-semibold text-light mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {!stats ? (
                  <p className="text-soft">Loading activity...</p>
                ) : (
                  stats.recentActivity.map((activity: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-border/20 last:border-b-0"
                    >
                      <div>
                        <p className="text-light font-medium">
                          {activity.user}
                        </p>
                        <p className="text-soft text-sm">{activity.action}</p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-medium ${
                            activity.amount.startsWith("+")
                              ? "text-green-400"
                              : "text-red-400"
                          }`}
                        >
                          {activity.amount}
                        </p>
                        <p className="text-soft text-sm">{activity.time}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass rounded-xl p-6 border border-soft/10">
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full bg-neon-pink/20 hover:bg-neon-pink/30 text-neon-pink rounded-xl py-3 px-4 border border-neon-pink/30 hover:border-neon-pink/50 transition-all duration-300 text-left hover:scale-[1.02]">
                  🔧 Manage Game Settings
                </button>
                <button className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-xl py-3 px-4 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 text-left hover:scale-[1.02]">
                  👥 View User Reports
                </button>
                <button className="w-full bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-xl py-3 px-4 border border-green-500/30 hover:border-green-500/50 transition-all duration-300 text-left hover:scale-[1.02]">
                  💰 Financial Overview
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
