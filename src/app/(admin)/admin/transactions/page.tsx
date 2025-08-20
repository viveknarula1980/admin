"use client";

import { useState, useEffect } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import TransactionDetailsModal from "@/components/admin/TransactionDetailsModal";
import { TransactionsApiService, Transaction, TransactionFilters, TransactionStats } from "@/utils/api/transactionsApi";

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [stats, setStats] = useState<TransactionStats | null>(null);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalTransactions, setTotalTransactions] = useState(0);

    // Filters
    const [filters, setFilters] = useState<TransactionFilters>({
        type: "all",
        status: "all",
        game: "all",
        search: "",
    });

    const itemsPerPage = 20;

    useEffect(() => {
        loadTransactions();
        loadStats();
    }, [currentPage, filters]);

    const loadTransactions = async () => {
        try {
            setLoading(true);
            setError(null);

            const filterParams = Object.fromEntries(Object.entries(filters).filter(([key, value]) => value && value !== "all"));

            const result = await TransactionsApiService.fetchTransactions(currentPage, itemsPerPage, filterParams);
            setTransactions(result.transactions);
            setTotalPages(result.pages);
            setTotalTransactions(result.total);
        } catch (err) {
            setError("Failed to load transactions");
            console.error("Error loading transactions:", err);
        } finally {
            setLoading(false);
        }
    };

    const loadStats = async () => {
        try {
            const statsData = await TransactionsApiService.fetchTransactionStats();
            setStats(statsData);
        } catch (err) {
            console.error("Error loading transaction stats:", err);
        }
    };

    const handleFilterChange = (key: keyof TransactionFilters, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setCurrentPage(1); // Reset to first page when filters change
    };

    const handleSearchChange = (value: string) => {
        setFilters((prev) => ({ ...prev, search: value }));
        setCurrentPage(1);
    };

    const openTransactionDetails = (transaction: Transaction) => {
        setSelectedTransaction(transaction);
        setShowDetailsModal(true);
    };

    const exportTransactions = async () => {
        try {
            const filterParams = Object.fromEntries(Object.entries(filters).filter(([key, value]) => value && value !== "all"));

            const blob = await TransactionsApiService.exportTransactions(filterParams);
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `transactions_${new Date().toISOString().split("T")[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (err) {
            console.error("Error exporting transactions:", err);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "completed":
                return "text-green-400";
            case "pending":
                return "text-yellow-400";
            case "failed":
                return "text-red-400";
            case "cancelled":
                return "text-gray-400";
            default:
                return "text-gray-400";
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case "deposit":
                return "text-green-400";
            case "withdrawal":
                return "text-blue-400";
            case "bet":
                return "text-orange-400";
            case "win":
                return "text-green-400";
            case "loss":
                return "text-red-400";
            default:
                return "text-gray-400";
        }
    };

    const formatAmount = (amount: number, type: string) => {
        const sign = type === "deposit" || type === "win" ? "+" : type === "withdrawal" || type === "bet" || type === "loss" ? "-" : "";
        return `${sign}$${amount.toFixed(2)}`;
    };

    return (
        <div className="flex min-h-screen">
            <AdminSidebar />

            <div className="flex-1">
                <div className="p-6">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Transactions</h1>
                        <p className="text-gray-400">Monitor and manage platform transactions</p>
                    </div>

                    {/* Stats Cards */}
                    {stats && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="glass rounded-xl p-6 border border-soft/10">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm font-medium">Total Volume</p>
                                        <p className="text-2xl font-bold text-white mt-2">${stats.totalVolume.toLocaleString()}</p>
                                        <p className="text-sm mt-2 text-green-400">All time</p>
                                    </div>
                                    <div className="text-3xl">💰</div>
                                </div>
                            </div>
                            <div className="glass rounded-xl p-6 border border-soft/10">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm font-medium">Daily Volume</p>
                                        <p className="text-2xl font-bold text-white mt-2">${stats.dailyVolume.toLocaleString()}</p>
                                        <p className="text-sm mt-2 text-blue-400">Last 24h</p>
                                    </div>
                                    <div className="text-3xl">📈</div>
                                </div>
                            </div>
                            <div className="glass rounded-xl p-6 border border-soft/10">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm font-medium">Pending</p>
                                        <p className="text-2xl font-bold text-white mt-2">{stats.pendingTransactions}</p>
                                        <p className="text-sm mt-2 text-yellow-400">Requires attention</p>
                                    </div>
                                    <div className="text-3xl">⏳</div>
                                </div>
                            </div>
                            <div className="glass rounded-xl p-6 border border-soft/10">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm font-medium">Weekly Volume</p>
                                        <p className="text-2xl font-bold text-white mt-2">${stats.weeklyVolume.toLocaleString()}</p>
                                        <p className="text-sm mt-2 text-purple-400">Last 7 days</p>
                                    </div>
                                    <div className="text-3xl">📊</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Filters and Search */}
                    <div className="glass rounded-xl p-6 border border-soft/10 mb-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-4">
                            {/* Search */}
                            <div className="xl:col-span-2">
                                <input
                                    type="text"
                                    placeholder="Search transactions..."
                                    value={filters.search || ""}
                                    onChange={(e) => handleSearchChange(e.target.value)}
                                    className="w-full px-3 py-2 bg-card/20 border border-soft/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-neon-pink/50"
                                />
                            </div>

                            {/* Type Filter */}
                            <select
                                value={filters.type || "all"}
                                onChange={(e) => handleFilterChange("type", e.target.value)}
                                className="px-3 py-2 bg-background/80 border border-soft/30 rounded-lg text-light focus:outline-none focus:border-neon-pink/50 appearance-none cursor-pointer"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                                    backgroundPosition: "right 0.5rem center",
                                    backgroundRepeat: "no-repeat",
                                    backgroundSize: "1.5em 1.5em",
                                    paddingRight: "2.5rem",
                                }}
                            >
                                <option value="all" className="bg-background text-white">
                                    All Types
                                </option>
                                <option value="deposit" className="bg-background text-white">
                                    Deposits
                                </option>
                                <option value="withdrawal" className="bg-background text-white">
                                    Withdrawals
                                </option>
                                <option value="bet" className="bg-background text-white">
                                    Bets
                                </option>
                                <option value="win" className="bg-background text-white">
                                    Wins
                                </option>
                                <option value="loss" className="bg-background text-white">
                                    Losses
                                </option>
                            </select>

                            {/* Status Filter */}
                            <select
                                value={filters.status || "all"}
                                onChange={(e) => handleFilterChange("status", e.target.value)}
                                className="px-3 py-2 bg-background/80 border border-soft/30 rounded-lg text-white focus:outline-none focus:border-neon-pink/50 appearance-none cursor-pointer"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                                    backgroundPosition: "right 0.5rem center",
                                    backgroundRepeat: "no-repeat",
                                    backgroundSize: "1.5em 1.5em",
                                    paddingRight: "2.5rem",
                                }}
                            >
                                <option value="all" className="bg-background text-white">
                                    All Status
                                </option>
                                <option value="completed" className="bg-background text-white">
                                    Completed
                                </option>
                                <option value="pending" className="bg-background text-white">
                                    Pending
                                </option>
                                <option value="failed" className="bg-background text-white">
                                    Failed
                                </option>
                                <option value="cancelled" className="bg-background text-white">
                                    Cancelled
                                </option>
                            </select>

                            {/* Game Filter */}
                            <select
                                value={filters.game || "all"}
                                onChange={(e) => handleFilterChange("game", e.target.value)}
                                className="px-3 py-2 bg-background/80 border border-soft/30 rounded-lg text-white focus:outline-none focus:border-neon-pink/50 appearance-none cursor-pointer"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                                    backgroundPosition: "right 0.5rem center",
                                    backgroundRepeat: "no-repeat",
                                    backgroundSize: "1.5em 1.5em",
                                    paddingRight: "2.5rem",
                                }}
                            >
                                <option value="all" className="bg-background text-white">
                                    All Games
                                </option>
                                <option value="coinflip" className="bg-background text-white">
                                    Coinflip
                                </option>
                                <option value="dice" className="bg-background text-white">
                                    Dice
                                </option>
                                <option value="crash" className="bg-background text-white">
                                    Crash
                                </option>
                                <option value="mines" className="bg-background text-white">
                                    Mines
                                </option>
                                <option value="slots" className="bg-background text-white">
                                    Slots
                                </option>
                                <option value="plinko" className="bg-background text-white">
                                    Plinko
                                </option>
                            </select>

                            {/* Export Button */}
                            <button onClick={exportTransactions} className="px-4 py-2 bg-neon-pink/20 text-neon-pink border border-neon-pink/30 rounded-lg hover:bg-neon-pink/30 hover:border-neon-pink/50 transition-all duration-300">
                                Export CSV
                            </button>
                        </div>
                    </div>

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
                            <button onClick={loadTransactions} className="mt-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
                                Retry
                            </button>
                        </div>
                    )}

                    {/* Transactions Table */}
                    {!loading && !error && (
                        <div className="glass rounded-xl border border-soft/10 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-card/20 border-b border-soft/30 text-left text-sm font-medium text-soft">
                                        <tr>
                                            <th className="px-6 py-4 ">Transaction ID</th>
                                            <th className="px-6 py-4 ">User</th>
                                            <th className="px-6 py-4 ">Type</th>
                                            <th className="px-6 py-4 ">Game</th>
                                            <th className="px-6 py-4 ">Amount</th>
                                            <th className="px-6 py-4 ">Status</th>
                                            <th className="px-6 py-4 ">Time</th>
                                            <th className="px-6 py-4">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-soft/20">
                                        {transactions.map((transaction) => (
                                            <tr key={transaction.id} className="hover:bg-card/10 transition-colors">
                                                <td className="px-6 py-4 text-sm text-light font-mono">{transaction.id}</td>
                                                <td className="px-6 py-4 text-sm text-light">{transaction.username}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <span className={`capitalize ${getTypeColor(transaction.type)}`}>{transaction.type}</span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-soft">{transaction.game ? <span className="capitalize">{transaction.game}</span> : <span className="text-gray-500">-</span>}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <div className="flex flex-col">
                                                        <span className={`font-medium ${getTypeColor(transaction.type)}`}>{formatAmount(transaction.amount, transaction.type)}</span>
                                                        <span className="text-xs text-soft">{transaction.currency}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                            transaction.status === "completed" ? "bg-green-500/20 text-green-400" : transaction.status === "pending" ? "bg-yellow-500/20 text-yellow-400" : transaction.status === "failed" ? "bg-red-500/20 text-red-400" : "bg-gray-500/20 text-gray-400"
                                                        }`}
                                                    >
                                                        {transaction.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-300">{new Date(transaction.timestamp).toLocaleString()}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <button onClick={() => openTransactionDetails(transaction)} className="text-neon-pink hover:text-neon-pink/80 transition-colors">
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="px-6 py-4 border-t border-border/30 flex items-center justify-between">
                                    <div className="text-sm text-gray-400">
                                        Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, totalTransactions)} of {totalTransactions} transactions
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                                            disabled={currentPage === 1}
                                            className="px-3 py-1 text-sm bg-card/20 text-white border border-border/30 rounded-lg hover:bg-card/40 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Previous
                                        </button>
                                        <span className="text-sm text-gray-400">
                                            Page {currentPage} of {totalPages}
                                        </span>
                                        <button
                                            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                                            disabled={currentPage === totalPages}
                                            className="px-3 py-1 text-sm bg-card/20 text-white border border-border/30 rounded-lg hover:bg-card/40 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && transactions.length === 0 && (
                        <div className="glass rounded-xl p-12 border border-soft/10 text-center">
                            <div className="text-6xl mb-4">💸</div>
                            <h3 className="text-xl font-semibold text-white mb-2">No transactions found</h3>
                            <p className="text-gray-400">Try adjusting your filters or search criteria</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Transaction Details Modal */}
            {showDetailsModal && selectedTransaction && (
                <TransactionDetailsModal
                    transaction={selectedTransaction}
                    onClose={() => {
                        setShowDetailsModal(false);
                        setSelectedTransaction(null);
                    }}
                    onStatusUpdate={loadTransactions}
                />
            )}
        </div>
    );
}
