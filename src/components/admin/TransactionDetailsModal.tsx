"use client";

import { useState } from "react";
import { Transaction, TransactionsApiService } from "@/utils/api/transactionsApi";

interface TransactionDetailsModalProps {
    transaction: Transaction;
    onClose: () => void;
    onStatusUpdate: () => void;
}

export default function TransactionDetailsModal({ transaction, onClose, onStatusUpdate }: TransactionDetailsModalProps) {
    const [updating, setUpdating] = useState(false);

    const updateStatus = async (newStatus: Transaction['status']) => {
        try {
            setUpdating(true);
            await TransactionsApiService.updateTransactionStatus(transaction.id, newStatus);
            onStatusUpdate();
            onClose();
        } catch (error) {
            console.error("Error updating transaction status:", error);
        } finally {
            setUpdating(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'text-green-400 bg-green-500/20 border-green-500/30';
            case 'pending': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
            case 'failed': return 'text-red-400 bg-red-500/20 border-red-500/30';
            case 'cancelled': return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
            default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'deposit': return 'text-green-400';
            case 'withdrawal': return 'text-blue-400';
            case 'bet': return 'text-orange-400';
            case 'win': return 'text-green-400';
            case 'loss': return 'text-red-400';
            default: return 'text-gray-400';
        }
    };

    const formatAmount = (amount: number, type: string) => {
        const sign = type === 'deposit' || type === 'win' ? '+' : type === 'withdrawal' || type === 'bet' || type === 'loss' ? '-' : '';
        return `${sign}$${amount.toFixed(2)}`;
    };

    const canUpdateStatus = transaction.status === 'pending';

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="glass rounded-xl border border-soft/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="p-6 border-b border-border/30">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-white">Transaction Details</h2>
                            <p className="text-gray-400 mt-1">ID: {transaction.id}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-400">User</label>
                                <p className="text-white font-medium">{transaction.username}</p>
                                <p className="text-xs text-gray-400">ID: {transaction.userId}</p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-400">Type</label>
                                <p className={`text-lg font-medium capitalize ${getTypeColor(transaction.type)}`}>
                                    {transaction.type}
                                </p>
                            </div>

                            {transaction.game && (
                                <div>
                                    <label className="text-sm font-medium text-gray-400">Game</label>
                                    <p className="text-white font-medium capitalize">{transaction.game}</p>
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-400">Amount</label>
                                <div className="flex items-baseline space-x-2">
                                    <p className={`text-2xl font-bold ${getTypeColor(transaction.type)}`}>
                                        {formatAmount(transaction.amount, transaction.type)}
                                    </p>
                                    <p className="text-gray-400">{transaction.currency}</p>
                                </div>
                                {transaction.fees && (
                                    <p className="text-sm text-gray-400 mt-1">
                                        Fees: ${transaction.fees.toFixed(2)}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-400">Status</label>
                                <div className="flex items-center space-x-3 mt-1">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(transaction.status)}`}>
                                        {transaction.status}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-400">Timestamp</label>
                                <p className="text-white">{new Date(transaction.timestamp).toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="text-sm font-medium text-gray-400">Description</label>
                        <p className="text-white mt-1">{transaction.description}</p>
                    </div>

                    {/* Blockchain Information */}
                    {(transaction.txHash || transaction.walletAddress) && (
                        <div className="bg-card/20 rounded-lg p-4 border border-border/30">
                            <h3 className="text-lg font-semibold text-white mb-3">Blockchain Information</h3>
                            <div className="space-y-3">
                                {transaction.txHash && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-400">Transaction Hash</label>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <p className="text-white font-mono text-sm break-all">{transaction.txHash}</p>
                                            <button
                                                onClick={() => copyToClipboard(transaction.txHash!)}
                                                className="text-neon-pink hover:text-neon-pink/80 transition-colors flex-shrink-0"
                                                title="Copy to clipboard"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {transaction.walletAddress && (
                                    <div>
                                        <label className="text-sm font-medium text-gray-400">Wallet Address</label>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <p className="text-white font-mono text-sm break-all">{transaction.walletAddress}</p>
                                            <button
                                                onClick={() => copyToClipboard(transaction.walletAddress!)}
                                                className="text-neon-pink hover:text-neon-pink/80 transition-colors flex-shrink-0"
                                                title="Copy to clipboard"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Status Update Actions */}
                    {canUpdateStatus && (
                        <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                            <h3 className="text-lg font-semibold text-white mb-3">Update Status</h3>
                            <p className="text-gray-400 text-sm mb-4">
                                This transaction is pending. You can manually update its status if needed.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => updateStatus('completed')}
                                    disabled={updating}
                                    className="px-4 py-2 bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg hover:bg-green-500/30 hover:border-green-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {updating ? 'Updating...' : 'Mark Completed'}
                                </button>
                                <button
                                    onClick={() => updateStatus('failed')}
                                    disabled={updating}
                                    className="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/30 hover:border-red-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {updating ? 'Updating...' : 'Mark Failed'}
                                </button>
                                <button
                                    onClick={() => updateStatus('cancelled')}
                                    disabled={updating}
                                    className="px-4 py-2 bg-gray-500/20 text-gray-400 border border-gray-500/30 rounded-lg hover:bg-gray-500/30 hover:border-gray-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {updating ? 'Updating...' : 'Cancel'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-border/30 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-card/20 text-white border border-border/30 rounded-lg hover:bg-card/40 hover:border-border/50 transition-all duration-300"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
