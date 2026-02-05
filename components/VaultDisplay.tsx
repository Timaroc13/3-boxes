"use client";

import { useReadContract } from "wagmi";
import { GAME_ABI } from "@/lib/contracts/abi";
import { GAME_CONTRACT_ADDRESS } from "@/lib/contracts/addresses";
import { formatUnits } from "viem";

export function VaultDisplay() {
  // Direct query to getVaultBalance with auto-refresh
  const { data: vaultBalance, isLoading, error } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getVaultBalance",
    query: {
      refetchInterval: 3000, // Refresh every 3 seconds
    },
  });

  console.log('VaultDisplay - Loading:', isLoading);
  console.log('VaultDisplay - Vault Balance:', vaultBalance);
  console.log('VaultDisplay - Error:', error);
  console.log('VaultDisplay - Contract Address:', GAME_CONTRACT_ADDRESS);

  const displayValue = vaultBalance !== undefined 
    ? `${formatUnits(vaultBalance, 6)} USDC`
    : (isLoading ? "..." : (error ? "Error" : "0 USDC"));

  return (
    <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-2xl p-8 border border-purple-500/30">
      <div className="text-center">
        <p className="text-sm text-gray-400 uppercase tracking-wide mb-2">
          Total Vault Value
        </p>
        <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
          {displayValue}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          85% goes to Grand Prize winner
        </p>
        {error && (
          <p className="text-xs text-red-400 mt-2">
            Check console for details
          </p>
        )}
      </div>
    </div>
  );
}
