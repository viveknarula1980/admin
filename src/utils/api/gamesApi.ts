import { GameSettings } from "@/components/admin/GameSettingsModal";

// API endpoints for games management
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export class GamesApiService {
    // Fetch all games data
    static async fetchGames(): Promise<GameSettings[]> {
        try {
            // TODO: Uncomment when API is ready
            // const response = await fetch(`${API_BASE_URL}/admin/games`, {
            //     method: 'GET',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            //     }
            // });
            // if (!response.ok) throw new Error('Failed to fetch games');
            // return await response.json();

            // Dummy data for now - simulating API delay
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve([
                        {
                            id: "coinflip",
                            name: "Coinflip",
                            icon: "🪙",
                            enabled: true,
                            running: true,
                            minBet: 0.01,
                            maxBet: 100,
                            houseEdge: 2.0,
                            totalPlayed: 1234,
                            revenue: 2456.78,
                        },
                        {
                            id: "dice",
                            name: "Dice",
                            icon: "🎲",
                            enabled: true,
                            running: true,
                            minBet: 0.01,
                            maxBet: 50,
                            houseEdge: 1.5,
                            totalPlayed: 987,
                            revenue: 1876.45,
                        },
                        {
                            id: "crash",
                            name: "Crash",
                            icon: "🚀",
                            enabled: true,
                            running: false,
                            minBet: 0.05,
                            maxBet: 200,
                            houseEdge: 1.0,
                            totalPlayed: 567,
                            revenue: 3421.12,
                        },
                        {
                            id: "mines",
                            name: "Mines",
                            icon: "💣",
                            enabled: true,
                            running: true,
                            minBet: 0.01,
                            maxBet: 75,
                            houseEdge: 2.5,
                            totalPlayed: 432,
                            revenue: 987.65,
                        },
                        {
                            id: "slots",
                            name: "Slots",
                            icon: "🎰",
                            enabled: false,
                            running: false,
                            minBet: 0.1,
                            maxBet: 25,
                            houseEdge: 3.0,
                            totalPlayed: 234,
                            revenue: 567.89,
                        },
                        {
                            id: "plinko",
                            name: "Plinko",
                            icon: "⚪",
                            enabled: true,
                            running: true,
                            minBet: 0.01,
                            maxBet: 100,
                            houseEdge: 1.8,
                            totalPlayed: 789,
                            revenue: 1543.21,
                        },
                    ]);
                }, 800); // Simulate API delay
            });
        } catch (error) {
            console.error("Error fetching games:", error);
            throw error;
        }
    }

    // Update complete game settings
    static async updateGame(gameId: string, updates: Partial<GameSettings>): Promise<GameSettings> {
        try {
            // TODO: Uncomment when API is ready
            // const response = await fetch(`${API_BASE_URL}/admin/games/${gameId}`, {
            //     method: 'PUT',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            //     },
            //     body: JSON.stringify(updates),
            // });
            // if (!response.ok) throw new Error('Failed to update game');
            // return await response.json();

            // Dummy response for now
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({ ...updates } as GameSettings);
                }, 500);
            });
        } catch (error) {
            console.error("Error updating game:", error);
            throw error;
        }
    }

    // Toggle game enabled/disabled status
    static async toggleGameEnabled(gameId: string, enabled: boolean): Promise<void> {
        try {
            // TODO: Uncomment when API is ready
            // const response = await fetch(`${API_BASE_URL}/admin/games/${gameId}/toggle`, {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            //     },
            //     body: JSON.stringify({ enabled }),
            // });
            // if (!response.ok) throw new Error('Failed to toggle game');

            // Dummy delay for now
            return new Promise((resolve) => {
                setTimeout(resolve, 300);
            });
        } catch (error) {
            console.error("Error toggling game enabled:", error);
            throw error;
        }
    }

    // Toggle game running/stopped status
    static async toggleGameRunning(gameId: string, running: boolean): Promise<void> {
        try {
            // TODO: Uncomment when API is ready
            // const response = await fetch(`${API_BASE_URL}/admin/games/${gameId}/status`, {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            //     },
            //     body: JSON.stringify({ running }),
            // });
            // if (!response.ok) throw new Error('Failed to update game status');

            // Dummy delay for now
            return new Promise((resolve) => {
                setTimeout(resolve, 300);
            });
        } catch (error) {
            console.error("Error updating game status:", error);
            throw error;
        }
    }

    // Update bet limits for a specific game
    static async updateBetLimits(gameId: string, minBet: number, maxBet: number): Promise<void> {
        try {
            // TODO: Uncomment when API is ready
            // const response = await fetch(`${API_BASE_URL}/admin/games/${gameId}/bet-limits`, {
            //     method: 'PUT',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            //     },
            //     body: JSON.stringify({ minBet, maxBet }),
            // });
            // if (!response.ok) throw new Error('Failed to update bet limits');

            // Dummy delay for now
            return new Promise((resolve) => {
                setTimeout(resolve, 300);
            });
        } catch (error) {
            console.error("Error updating bet limits:", error);
            throw error;
        }
    }

    // Update house edge for a specific game
    static async updateHouseEdge(gameId: string, houseEdge: number): Promise<void> {
        try {
            // TODO: Uncomment when API is ready
            // const response = await fetch(`${API_BASE_URL}/admin/games/${gameId}/house-edge`, {
            //     method: 'PUT',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            //     },
            //     body: JSON.stringify({ houseEdge }),
            // });
            // if (!response.ok) throw new Error('Failed to update house edge');

            // Dummy delay for now
            return new Promise((resolve) => {
                setTimeout(resolve, 300);
            });
        } catch (error) {
            console.error("Error updating house edge:", error);
            throw error;
        }
    }

    // Get game analytics/statistics
    static async getGameAnalytics(gameId: string): Promise<any> {
        try {
            // TODO: Uncomment when API is ready
            // const response = await fetch(`${API_BASE_URL}/admin/games/${gameId}/analytics`, {
            //     method: 'GET',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            //     }
            // });
            // if (!response.ok) throw new Error('Failed to fetch game analytics');
            // return await response.json();

            // Dummy analytics data
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        dailyPlayers: Math.floor(Math.random() * 100) + 50,
                        weeklyRevenue: Math.floor(Math.random() * 5000) + 1000,
                        averageBet: Math.floor(Math.random() * 50) + 10,
                        winRate: Math.floor(Math.random() * 30) + 40,
                    });
                }, 400);
            });
        } catch (error) {
            console.error("Error fetching game analytics:", error);
            throw error;
        }
    }
}
