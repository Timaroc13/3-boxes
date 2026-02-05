"use client";

import { useState, useEffect } from "react";
import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { GAME_ABI, USDC_ABI } from "@/lib/contracts/abi";
import { GAME_CONTRACT_ADDRESS, USDC_CONTRACT_ADDRESS } from "@/lib/contracts/addresses";
import { formatUnits, parseUnits } from "viem";

interface AdminPanelProps {
  isOwner: boolean;
}

export function AdminPanel({ isOwner }: AdminPanelProps) {
  const [seedAmount, setSeedAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [showPanel, setShowPanel] = useState(false);

  const { data: isPaused, refetch: refetchPaused } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "paused",
  });

  const { data: vaultBalance, refetch: refetchVault } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getVaultBalance",
  });

  const { writeContract: approveWrite, data: approveHash } = useWriteContract();
  const { writeContract: seedWrite, data: seedHash } = useWriteContract();
  const { writeContract: withdrawWrite, data: withdrawHash } = useWriteContract();
  const { writeContract: pauseWrite, data: pauseHash } = useWriteContract();
  const { writeContract: unpauseWrite, data: unpauseHash } = useWriteContract();

  const { isSuccess: approveSuccess } = useWaitForTransactionReceipt({ hash: approveHash });
  const { isSuccess: seedSuccess } = useWaitForTransactionReceipt({ hash: seedHash });
  const { isSuccess: withdrawSuccess } = useWaitForTransactionReceipt({ hash: withdrawHash });
  const { isSuccess: pauseSuccess } = useWaitForTransactionReceipt({ hash: pauseHash });
  const { isSuccess: unpauseSuccess } = useWaitForTransactionReceipt({ hash: unpauseHash });

  // Auto-progress seed after approval
  useEffect(() => {
    if (approveSuccess && seedAmount) {
      setTimeout(() => {
        const amountWei = parseUnits(seedAmount, 6);
        seedWrite({
          address: GAME_CONTRACT_ADDRESS,
          abi: GAME_ABI,
          functionName: "seedVault",
          args: [amountWei],
        });
      }, 500);
    }
  }, [approveSuccess, seedAmount]);

  // Refetch on success
  useEffect(() => {
    if (seedSuccess || withdrawSuccess || pauseSuccess || unpauseSuccess) {
      setTimeout(() => {
        refetchVault();
        refetchPaused();
      }, 2000);
    }
  }, [seedSuccess, withdrawSuccess, pauseSuccess, unpauseSuccess, refetchVault, refetchPaused]);

  if (!isOwner) return null;

  const handleSeed = async () => {
    if (!seedAmount) return;
    const amountWei = parseUnits(seedAmount, 6);
    
    approveWrite({
      address: USDC_CONTRACT_ADDRESS,
      abi: USDC_ABI,
      functionName: "approve",
      args: [GAME_CONTRACT_ADDRESS, amountWei],
    });
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount) return;
    const amountWei = parseUnits(withdrawAmount, 6);
    
    withdrawWrite({
      address: GAME_CONTRACT_ADDRESS,
      abi: GAME_ABI,
      functionName: "withdrawVault",
      args: [amountWei],
    });
  };

  const handlePause = () => {
    pauseWrite({
      address: GAME_CONTRACT_ADDRESS,
      abi: GAME_ABI,
      functionName: "pause",
    });
  };

  const handleUnpause = () => {
    unpauseWrite({
      address: GAME_CONTRACT_ADDRESS,
      abi: GAME_ABI,
      functionName: "unpause",
    });
  };

  return (
    <div className="mb-6">
      <button
        onClick={() => setShowPanel(!showPanel)}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-between"
      >
        <span>⚙️ Admin Controls</span>
        <span>{showPanel ? "▼" : "▶"}</span>
      </button>

      {showPanel && (
        <div className="mt-4 bg-gray-800/50 rounded-xl p-6 border border-purple-500/30 space-y-6">
          {/* Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-900/50 p-4 rounded-lg">
              <p className="text-xs text-gray-400 mb-1">Vault Balance</p>
              <p className="text-2xl font-bold text-yellow-400">
                {vaultBalance ? formatUnits(vaultBalance, 6) : "0"} USDC
              </p>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg">
              <p className="text-xs text-gray-400 mb-1">Game Status</p>
              <p className={`text-2xl font-bold ${isPaused ? "text-red-400" : "text-green-400"}`}>
                {isPaused ? "⏸️ Paused" : "▶️ Active"}
              </p>
            </div>
          </div>

          {/* Seed Vault */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300 font-semibold">💰 Seed Vault</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={seedAmount}
                onChange={(e) => setSeedAmount(e.target.value)}
                placeholder="Amount (USDC)"
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={handleSeed}
                disabled={!seedAmount || approveHash !== undefined}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Seed
              </button>
            </div>
            {approveHash && !seedSuccess && (
              <p className="text-xs text-yellow-400">Approving & seeding...</p>
            )}
            {seedSuccess && (
              <p className="text-xs text-green-400">✓ Vault seeded!</p>
            )}
          </div>

          {/* Withdraw */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300 font-semibold">💸 Withdraw from Vault</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                placeholder="Amount (USDC)"
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={handleWithdraw}
                disabled={!withdrawAmount || !isPaused}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Withdraw
              </button>
            </div>
            {!isPaused && (
              <p className="text-xs text-orange-400">⚠️ Must pause game first</p>
            )}
            {withdrawSuccess && (
              <p className="text-xs text-green-400">✓ Withdrawal complete!</p>
            )}
          </div>

          {/* Pause/Unpause */}
          <div className="flex gap-3">
            <button
              onClick={handlePause}
              disabled={isPaused === true}
              className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              ⏸️ Pause Game
            </button>
            <button
              onClick={handleUnpause}
              disabled={isPaused === false}
              className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              ▶️ Unpause Game
            </button>
          </div>

          {(pauseSuccess || unpauseSuccess) && (
            <p className="text-xs text-green-400 text-center">✓ Status updated!</p>
          )}
        </div>
      )}
    </div>
  );
}
