"use client";

import { useEffect, useState } from "react";
import { useReadContract, useAccount } from "wagmi";
import { USDC_ABI } from "@/lib/contracts/abi";
import { USDC_CONTRACT_ADDRESS } from "@/lib/contracts/addresses";
import { formatUnits } from "viem";

interface GameResultsProps {
  playHash?: `0x${string}`;
  boxSelection: number | null;
  onReset: () => void;
}

export function GameResults({ playHash, boxSelection, onReset }: GameResultsProps) {
  const { address } = useAccount();
  const [usdcBalanceBefore, setUsdcBalanceBefore] = useState<bigint | null>(null);
  const [balanceSet, setBalanceSet] = useState(false);

  const { data: currentBalance, refetch } = useReadContract({
    address: USDC_CONTRACT_ADDRESS,
    abi: USDC_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  // Store initial balance before game starts
  useEffect(() => {
    if (currentBalance && !balanceSet) {
      // Store the current balance (before approval/play)
      setUsdcBalanceBefore(currentBalance);
      setBalanceSet(true);
    }
  }, [currentBalance, balanceSet]);

  // Refetch balance when transaction completes and reset for next game
  useEffect(() => {
    if (playHash) {
      setTimeout(() => {
        refetch();
        // Reset balance tracking for next game
        setTimeout(() => {
          setBalanceSet(false);
          setUsdcBalanceBefore(null);
        }, 3000);
      }, 2000);
    }
  }, [playHash, refetch]);

  if (!currentBalance || !usdcBalanceBefore) {
    return (
      <div className="mt-8 text-center">
        <p className="text-gray-400 animate-pulse">Loading results...</p>
      </div>
    );
  }

  const balanceChange = currentBalance - usdcBalanceBefore;
  const netChange = Number(balanceChange) / 1e6;
  const won = balanceChange > -5_000_000n;

  return (
    <div className="mt-8 space-y-6">
      {/* Result Banner */}
      <div
        className={`rounded-2xl p-8 text-center border-2 ${
          won
            ? "bg-green-900/30 border-green-500"
            : "bg-gray-800/50 border-gray-600"
        }`}
      >
        {won ? (
          <>
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-3xl font-bold text-green-400 mb-2">
              You Won!
            </h3>
            <p className="text-5xl font-bold text-yellow-400">
              +{netChange.toFixed(2)} USDC
            </p>
            <p className="text-sm text-gray-400 mt-4">
              Mystery Box {(boxSelection ?? 0) + 1} was the winning choice!
            </p>
          </>
        ) : (
          <>
            <div className="text-6xl mb-4">😢</div>
            <h3 className="text-3xl font-bold text-gray-300 mb-2">
              Better Luck Next Time
            </h3>
            <p className="text-2xl text-gray-400">
              {netChange.toFixed(2)} USDC
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Mystery Box {(boxSelection ?? 0) + 1} wasn't the winner this time
            </p>
          </>
        )}
      </div>

      {/* Balance Summary */}
      <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
        <h4 className="text-sm text-gray-400 mb-3">Transaction Summary</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Before:</span>
            <span className="font-mono text-gray-300">
              {(Number(usdcBalanceBefore) / 1e6).toFixed(2)} USDC
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">After:</span>
            <span className="font-mono text-gray-300">
              {(Number(currentBalance) / 1e6).toFixed(2)} USDC
            </span>
          </div>
          <div className="border-t border-gray-700 pt-2 flex justify-between font-semibold">
            <span className={won ? "text-green-400" : "text-gray-400"}>
              Net Change:
            </span>
            <span
              className={`font-mono ${
                won ? "text-green-400" : "text-gray-400"
              }`}
            >
              {netChange >= 0 ? "+" : ""}
              {netChange.toFixed(2)} USDC
            </span>
          </div>
        </div>
      </div>

      {/* Transaction Link */}
      {playHash && (
        <div className="text-center">
          <a
            href={`https://sepolia.basescan.org/tx/${playHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-400 hover:text-blue-300 hover:underline"
          >
            View transaction on Basescan →
          </a>
        </div>
      )}

      {/* Play Again Button */}
      <div className="text-center">
        <button
          onClick={onReset}
          className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold text-lg transition-colors"
        >
          🎲 Play Again
        </button>
      </div>
    </div>
  );
}
