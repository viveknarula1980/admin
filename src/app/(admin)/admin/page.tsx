"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminRoot() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!username || !password) {
            setError("Please fill in all fields");
            return;
        }

        setIsLoading(true);

        // TODO: Implement API login call
        // const loginResponse = await fetch('/api/admin/login', {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //   },
        //   body: JSON.stringify({ username, password }),
        // });
        //
        // if (loginResponse.ok) {
        //   const data = await loginResponse.json();
        //   localStorage.setItem('admin_token', data.token);
        //   router.push('/admin/dashboard');
        // } else {
        //   setError('Invalid credentials');
        // }

        // For now, just redirect to dashboard after a brief delay
        setTimeout(() => {
            setIsLoading(false);
            router.push("/admin/dashboard");
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="max-w-md w-full space-y-8 p-8">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-light mb-2">Admin Login</h2>
                    {/* <p className="text-gray-400">Access the admin panel</p> */}
                </div>

                <div className="glass border border-soft/10 rounded-lg p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-soft mb-2">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-3 py-2 bg-background/50 border border-soft/10 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-pink focus:border-transparent"
                                placeholder="Enter username"
                                disabled={isLoading}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 bg-background/50 border border-soft/10 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-pink focus:border-transparent"
                                placeholder="Enter password"
                                disabled={isLoading}
                            />
                        </div>

                        {error && <div className="text-red-400 text-sm text-center">{error}</div>}

                        <button type="submit" disabled={isLoading} className="w-full bg-neon-pink hover:bg-neon-pink/80 disabled:opacity-50 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200">
                            {isLoading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
