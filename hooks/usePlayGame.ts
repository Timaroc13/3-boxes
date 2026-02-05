"use client";

import { useWriteContract, useWaitForTransactionReceipt, useAccount } from "wagmi";
import { GAME_ABI, USDC_ABI } from "@/lib/contracts/abi";
import { GAME_CONTRACT_ADDRESS, USDC_CONTRACT_ADDRESS, ENTRY_FEE } from "@/lib/contracts/addresses";
import { useState, useEffect } from "react";

export function usePlayGame() {
  const { address } = useAccount();
  const [boxSelection, setBoxSelection] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "approving" | "approved" | "playing" | "success" | "error">("idle");

  const { writeContract: approveWrite, data: approveHash, error: approveError } = useWriteContract();
  const { writeContract: playWrite, data: playHash, error: playError } = useWriteContract();

  const { isLoading: isApproving, isSuccess: isApproved } = useWaitForTransactionReceipt({
    hash: approveHash,
  });

  const { isLoading: isPlaying, isSuccess: isPlaySuccess } = useWaitForTransactionReceipt({
    hash: playHash,
  });

  // Auto-progress: approve -> play
  useEffect(() => {
    if (isApproved && boxSelection !== null && status === "approving") {
      console.log("Approval confirmed, starting play transaction...");
      setStatus("approved");
      
      // Small delay to ensure state updates
      setTimeout(() => {
        playWrite({
          address: GAME_CONTRACT_ADDRESS,
          abi: GAME_ABI,
          functionName: "play",
          args: [boxSelection],
        });
        setStatus("playing");
      }, 100);
    }
  }, [isApproved, boxSelection, status]);

  useEffect(() => {
    if (isPlaySuccess) {
      setStatus("success");
    }
  }, [isPlaySuccess]);

  // Handle errors
  useEffect(() => {
    if (approveError || playError) {
      console.error("Transaction error:", approveError || playError);
      setStatus("error");
    }
  }, [approveError, playError]);

  const play = async (box: number) => {
    if (!address) return;
    
    setBoxSelection(box);
    setStatus("approving");

    try {
      approveWrite({
        address: USDC_CONTRACT_ADDRESS,
        abi: USDC_ABI,
        functionName: "approve",
        args: [GAME_CONTRACT_ADDRESS, ENTRY_FEE],
      });
    } catch (error) {
      console.error("Error initiating approval:", error);
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setBoxSelection(null);
  };

  return {
    play,
    reset,
    status,
    boxSelection,
    isApproving,
    isPlaying,
    playHash,
    approveHash,
  };
}
