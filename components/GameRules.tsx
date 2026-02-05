"use client";

import { useState } from "react";

export function GameRules() {
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="mb-6">
      <button
        onClick={() => setShowRules(!showRules)}
        className="w-full bg-gray-800/50 hover:bg-gray-800 text-white px-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-between border border-gray-700"
      >
        <span>📖 How to Play & Rules</span>
        <span>{showRules ? "▼" : "▶"}</span>
      </button>

      {showRules && (
        <div className="mt-4 space-y-4 text-sm">
          {/* Basic Rules */}
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-purple-400 mb-3">🎮 Basic Rules</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• <strong>Entry Cost:</strong> 5 USDC per play</li>
              <li>• <strong>Choose 1 of 3 boxes</strong> - one box is randomly selected as the winner</li>
              <li>• <strong>Rate Limit:</strong> 10 plays per hour (one play every 6 minutes)</li>
              <li>• <strong>Two Ways to Win:</strong> Grand Prize or Partial Win</li>
            </ul>
          </div>

          {/* Grand Prize */}
          <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl p-6 border border-yellow-500/30">
            <h3 className="text-lg font-bold text-yellow-400 mb-3">🏆 Grand Prize</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Win <strong className="text-yellow-400">85% of the entire vault</strong></li>
              <li>• Starts at <strong>0.05% chance</strong></li>
              <li>• Increases by <strong>+0.01%</strong> after every non-jackpot play</li>
              <li>• Maximum probability: <strong>0.5%</strong></li>
              <li>• When someone wins, the round resets and probability returns to 0.05%</li>
            </ul>
          </div>

          {/* Partial Win */}
          <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 rounded-xl p-6 border border-green-500/30">
            <h3 className="text-lg font-bold text-green-400 mb-3">💰 Partial Win</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• If you select the winning box but don't hit the Grand Prize</li>
              <li>• Payout Range: <strong className="text-green-400">5.05 USDC to 100 USDC</strong></li>
              <li>• Minimum: <strong>1.01x</strong> your entry fee (guaranteed small profit)</li>
              <li>• Maximum: Lesser of <strong>5% of vault</strong> or <strong>20x entry fee</strong> (100 USDC)</li>
              <li>• Amount determined randomly within this range</li>
            </ul>
          </div>

          {/* Example Scenario */}
          <div className="bg-blue-900/20 rounded-xl p-6 border border-blue-500/30">
            <h3 className="text-lg font-bold text-blue-400 mb-3">💡 Example Scenario</h3>
            <div className="space-y-2 text-gray-300 text-xs">
              <p><strong>Setup:</strong> Vault has 500 USDC, Grand Prize probability at 0.11%</p>
              <p><strong>You play:</strong> Pay 5 USDC, choose Mystery Box 3</p>
              
              <div className="mt-3 space-y-3">
                <div className="bg-green-900/20 p-3 rounded border border-green-500/20">
                  <p className="text-green-400 font-semibold">✅ Outcome 1 - Grand Prize (0.11% chance):</p>
                  <p className="mt-1">Box 3 is winner + you hit Grand Prize → <strong className="text-yellow-400">Win 425 USDC</strong> (85% of vault) 🎉</p>
                </div>
                
                <div className="bg-yellow-900/20 p-3 rounded border border-yellow-500/20">
                  <p className="text-yellow-400 font-semibold">💰 Outcome 2 - Partial Win (~33% chance):</p>
                  <p className="mt-1">Box 3 is winner but no Grand Prize → <strong className="text-green-400">Win 5.05-100 USDC</strong> 💵</p>
                </div>
                
                <div className="bg-red-900/20 p-3 rounded border border-red-500/20">
                  <p className="text-red-400 font-semibold">❌ Outcome 3 - Loss (~66% chance):</p>
                  <p className="mt-1">Box 1 or 2 is winner → <strong>Lose 5 USDC</strong>, vault grows to 505 USDC 😢</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
