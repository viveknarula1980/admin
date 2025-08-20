// "use client";

// import { useState } from "react";
// import { GameSettings } from "./GameSettingsModal";
// import GameStatusIndicator from "./GameStatusIndicator";
// import GameToggle from "./GameToggle";

// interface GameManagementModalProps {
//     game: GameSettings;
//     onSave: (game: GameSettings) => void;
//     onClose: () => void;
//     onToggleEnabled: (gameId: string) => void;
//     onToggleRunning: (gameId: string) => void;
// }

// export default function GameManagementModal({ game, onSave, onClose, onToggleEnabled, onToggleRunning }: GameManagementModalProps) {
//     const [settings, setSettings] = useState<GameSettings>({ ...game });

//     const handleSave = () => {
//         onSave(settings);
//     };

//     const updateSetting = (key: keyof GameSettings, value: any) => {
//         setSettings((prev) => ({ ...prev, [key]: value }));
//     };

//     return (
//         <div className="fixed inset-0 bg-background-secondary/50 backdrop-blur-sm flex items-center justify-center z-50">
//             <div className="bg-background-secondary backdrop-blur-md rounded-xl border border-soft/10 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
//                 <div className="p-6">
//                     {/* Header */}
//                     <div className="flex items-center justify-between mb-6">
//                         <div className="flex items-center space-x-3">
//                             <span className="text-3xl">{game.icon}</span>
//                             <div>
//                                 <h2 className="text-2xl font-bold text-white">{game.name} Management</h2>
//                                 <GameStatusIndicator enabled={game.enabled} running={game.running} />
//                             </div>
//                         </div>
//                         <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors text-xl">
//                             ✕
//                         </button>
//                     </div>

//                     {/* Game Controls */}
//                     <div className="mb-6">
//                         <h3 className="text-lg font-semibold text-white mb-3">Game Controls</h3>
//                         <div className="bg-background/30 rounded-lg p-4">
//                             <GameToggle enabled={game.enabled} running={game.running} onToggleEnabled={() => onToggleEnabled(game.id)} onToggleRunning={() => onToggleRunning(game.id)} />
//                         </div>
//                     </div>

//                     {/* Game Statistics */}
//                     {/* <div className="mb-6">
//                         <h3 className="text-lg font-semibold text-white mb-3">Statistics</h3>
//                         <div className="grid grid-cols-2 gap-4">
//                             <div className="bg-background/30 rounded-lg p-4 border border-border/20">
//                                 <p className="text-sm text-gray-400">Total Games Played</p>
//                                 <p className="text-2xl font-bold text-white">{game.totalPlayed}</p>
//                             </div>
//                             <div className="bg-background/30 rounded-lg p-4 border border-border/20">
//                                 <p className="text-sm text-gray-400">Total Revenue</p>
//                                 <p className="text-2xl font-bold text-green-400">${game.revenue.toFixed(2)}</p>
//                             </div>
//                         </div>
//                     </div> */}

//                     {/* Game Settings */}
//                     <div className="mb-6">
//                         <h3 className="text-lg font-semibold text-white mb-3">Game Settings</h3>
//                         <div className="space-y-4">
//                             {/* Min Bet */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-300 mb-2">Minimum Bet ($)</label>
//                                 <input
//                                     type="number"
//                                     step="0.01"
//                                     min="0"
//                                     value={settings.minBet}
//                                     onChange={(e) => updateSetting("minBet", parseFloat(e.target.value) || 0)}
//                                     className="w-full px-3 py-2 bg-background/50 rounded-lg text-white focus:border-neon-pink/50 focus:outline-none transition-colors"
//                                 />
//                             </div>

//                             {/* Max Bet */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-300 mb-2">Maximum Bet ($)</label>
//                                 <input
//                                     type="number"
//                                     step="0.01"
//                                     min={settings.minBet}
//                                     value={settings.maxBet}
//                                     onChange={(e) => updateSetting("maxBet", parseFloat(e.target.value) || 0)}
//                                     className="w-full px-3 py-2 bg-background/50 rounded-lg text-white focus:border-neon-pink/50 focus:outline-none transition-colors"
//                                 />
//                             </div>

//                             {/* House Edge */}
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-300 mb-2">House Edge (%)</label>
//                                 <input
//                                     type="number"
//                                     step="0.1"
//                                     min="0"
//                                     max="10"
//                                     value={settings.houseEdge}
//                                     onChange={(e) => updateSetting("houseEdge", parseFloat(e.target.value) || 0)}
//                                     className="w-full px-3 py-2 bg-background/50 rounded-lg text-white focus:border-neon-pink/50 focus:outline-none transition-colors"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex space-x-3">
//                         <button onClick={onClose} className="flex-1 py-3 px-4 bg-gray-500/20 text-gray-300 border border-gray-500/30 rounded-lg hover:bg-gray-500/30 transition-all duration-300">
//                             Cancel
//                         </button>
//                         <button onClick={handleSave} className="flex-1 py-3 px-4 bg-neon-pink text-light border border-neon-pink/30 rounded-lg hover:bg-neon-pink/80">
//                             Save Changes
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }



"use client";

import { useState, useEffect } from "react";
import { GameSettings } from "./GameSettingsModal";
import GameStatusIndicator from "./GameStatusIndicator";
import GameToggle from "./GameToggle";

interface GameManagementModalProps {
  game: GameSettings;
  onSave: (game: GameSettings) => void;
  onClose: () => void;
  onToggleEnabled: (gameId: string) => void;
  onToggleRunning: (gameId: string) => void;
}

export default function GameManagementModal({
  game,
  onSave,
  onClose,
  onToggleEnabled,
  onToggleRunning,
}: GameManagementModalProps) {
  const [settings, setSettings] = useState<GameSettings>({ ...game });

  // Fetch rules from backend on mount
  useEffect(() => {
    const fetchRules = async () => {
      try {
        const res = await fetch("https://backend-deploye.onrender.com/rules"); // replace with your deployed backend URL
        const data = await res.json();
        setSettings(prev => ({
          ...prev,
          minBet: data.minBetSol || prev.minBet,
          maxBet: data.maxBetSol || prev.maxBet,
          houseEdge: data.houseEdge || prev.houseEdge || 1, // default 1% if not returned
        }));
      } catch (err) {
        console.error("Failed to fetch rules:", err);
      }
    };
    fetchRules();
  }, []);

  const handleSave = () => {
    onSave(settings);
  };

  const updateSetting = (key: keyof GameSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 bg-background-secondary/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-background-secondary backdrop-blur-md rounded-xl border border-soft/10 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">{game.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-white">{game.name} Management</h2>
                <GameStatusIndicator enabled={game.enabled} running={game.running} />
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors text-xl">
              ✕
            </button>
          </div>

          {/* Game Controls */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3">Game Controls</h3>
            <div className="bg-background/30 rounded-lg p-4">
              <GameToggle
                enabled={game.enabled}
                running={game.running}
                onToggleEnabled={() => onToggleEnabled(game.id)}
                onToggleRunning={() => onToggleRunning(game.id)}
              />
            </div>
          </div>

          {/* Game Settings */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3">Game Settings</h3>
            <div className="space-y-4">
              {/* Min Bet */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Minimum Bet ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={settings.minBet}
                  onChange={e => updateSetting("minBet", parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-background/50 rounded-lg text-white focus:border-neon-pink/50 focus:outline-none transition-colors"
                />
              </div>

              {/* Max Bet */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Maximum Bet ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min={settings.minBet}
                  value={settings.maxBet}
                  onChange={e => updateSetting("maxBet", parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-background/50 rounded-lg text-white focus:border-neon-pink/50 focus:outline-none transition-colors"
                />
              </div>

              {/* House Edge */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">House Edge (%)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={settings.houseEdge}
                  onChange={e => updateSetting("houseEdge", parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-background/50 rounded-lg text-white focus:border-neon-pink/50 focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-gray-500/20 text-gray-300 border border-gray-500/30 rounded-lg hover:bg-gray-500/30 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3 px-4 bg-neon-pink text-light border border-neon-pink/30 rounded-lg hover:bg-neon-pink/80"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
