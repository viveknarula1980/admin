"use client";

import { useState, useEffect } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import GameCard from "@/components/admin/GameCard";
import GameManagementModal from "@/components/admin/GameManagementModal";
import { GameSettings } from "@/components/admin/GameSettingsModal";
import { GamesApiService } from "@/utils/api/gamesApi";

export default function GamesManagement() {
    const [games, setGames] = useState<GameSettings[]>([]);
    const [selectedGame, setSelectedGame] = useState<GameSettings | null>(null);
    const [showSettings, setShowSettings] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch games data on component mount
    useEffect(() => {
        loadGames();
    }, []);

    const loadGames = async () => {
        try {
            setLoading(true);
            setError(null);
            const gamesData = await GamesApiService.fetchGames();
            setGames(gamesData);
        } catch (err) {
            setError("Failed to load games data");
            console.error("Error loading games:", err);
        } finally {
            setLoading(false);
        }
    };

    const toggleGameEnabled = async (gameId: string) => {
        try {
            const game = games.find((g) => g.id === gameId);
            if (!game) return;

            const newEnabledState = !game.enabled;

            // Optimistic update
            setGames(games.map((g) => (g.id === gameId ? { ...g, enabled: newEnabledState, running: newEnabledState ? g.running : false } : g)));

            // API call (commented for now)
            await GamesApiService.toggleGameEnabled(gameId, newEnabledState);
        } catch (err) {
            console.error("Error toggling game enabled:", err);
            // Revert optimistic update on error
            loadGames();
        }
    };

    const toggleGameRunning = async (gameId: string) => {
        try {
            const game = games.find((g) => g.id === gameId);
            if (!game) return;

            const newRunningState = !game.running;

            // Optimistic update
            setGames(games.map((g) => (g.id === gameId ? { ...g, running: newRunningState } : g)));

            // API call (commented for now)
            await GamesApiService.toggleGameRunning(gameId, newRunningState);
        } catch (err) {
            console.error("Error toggling game running:", err);
            // Revert optimistic update on error
            loadGames();
        }
    };

    const openGameSettings = (game: GameSettings) => {
        setSelectedGame(game);
        setShowSettings(true);
    };

    const updateGameSettings = async (updatedGame: GameSettings) => {
        try {
            // Optimistic update
            setGames(games.map((game) => (game.id === updatedGame.id ? updatedGame : game)));

            // API call (commented for now)
            await GamesApiService.updateGame(updatedGame.id, updatedGame);

            setShowSettings(false);
            setSelectedGame(null);
        } catch (err) {
            console.error("Error updating game settings:", err);
            // Revert optimistic update on error
            loadGames();
        }
    };

    const totalRevenue = games.reduce((sum, game) => sum + game.revenue, 0);
    const activeGames = games.filter((game) => game.enabled && game.running).length;
    const totalGames = games.length;

    return (
        <div className="flex min-h-screen">
            <AdminSidebar />

            <div className="flex-1">
                <div className="p-6">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Games Management</h1>
                        <p className="text-gray-400">Configure and monitor your gaming platform</p>
                    </div>

                    {/* Overview Stats */}
                    {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-card/20 backdrop-blur-md rounded-xl p-4 border border-border/30">
                            <p className="text-gray-400 text-sm">Total Games</p>
                            <p className="text-2xl font-bold text-white">{totalGames}</p>
                        </div>
                        <div className="bg-card/20 backdrop-blur-md rounded-xl p-4 border border-border/30">
                            <p className="text-gray-400 text-sm">Active Games</p>
                            <p className="text-2xl font-bold text-green-400">{activeGames}</p>
                        </div>
                        <div className="bg-card/20 backdrop-blur-md rounded-xl p-4 border border-border/30">
                            <p className="text-gray-400 text-sm">Total Revenue</p>
                            <p className="text-2xl font-bold text-green-400">${totalRevenue.toFixed(2)}</p>
                        </div>
                    </div> */}

                    {/* Loading State */}
                    {loading && (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-pink"></div>
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-4 mb-6">
                            <p className="text-red-400">{error}</p>
                            <button onClick={loadGames} className="mt-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
                                Retry
                            </button>
                        </div>
                    )}

                    {/* Games Grid */}
                    {!loading && !error && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                            {games.map((game) => (
                                <GameCard key={game.id} game={game} onClick={openGameSettings} />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Game Management Modal */}
            {showSettings && selectedGame && (
                <GameManagementModal
                    game={selectedGame}
                    onSave={updateGameSettings}
                    onToggleEnabled={toggleGameEnabled}
                    onToggleRunning={toggleGameRunning}
                    onClose={() => {
                        setShowSettings(false);
                        setSelectedGame(null);
                    }}
                />
            )}
        </div>
    );
}
