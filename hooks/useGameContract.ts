"use client";

import { useReadContract, useAccount } from "wagmi";
import { GAME_ABI } from "@/lib/contracts/abi";
import { GAME_CONTRACT_ADDRESS } from "@/lib/contracts/addresses";

export function useGameState() {
  const { data, isLoading, error, refetch } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getGameState",
  });

  return {
    gameState: data,
    isLoading,
    error,
    refetch,
  };
}

export function usePlayerState() {
  const { address } = useAccount();

  const { data: playerState } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getPlayerState",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  const { data: playsRemaining } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getPlaysRemaining",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  const { data: isInCooldown } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "isInCooldown",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  const { data: cooldownEndTime } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getCooldownEndTime",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });

  return {
    playerState,
    playsRemaining,
    isInCooldown,
    cooldownEndTime,
  };
}

export function useVaultBalance() {
  const { data, isLoading, refetch } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getVaultBalance",
  });

  return {
    vaultBalance: data,
    isLoading,
    refetch,
  };
}

export function useJackpotProbability() {
  const { data } = useReadContract({
    address: GAME_CONTRACT_ADDRESS,
    abi: GAME_ABI,
    functionName: "getCurrentJackpotProbability",
  });

  return {
    probability: data,
  };
}
