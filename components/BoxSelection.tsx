"use client";

import { usePlayGame } from "@/hooks/usePlayGame";
import { GameResults } from "./GameResults";

interface BoxSelectionProps {
  disabled?: boolean;
}

export function BoxSelection({ disabled }: BoxSelectionProps) {
  const { play, status, boxSelection, playHash, reset } = usePlayGame();

  const boxes = [0, 1, 2];

  // Show results after successful play
  if (status === "success") {
    return <GameResults playHash={playHash} boxSelection={boxSelection} onReset={reset} />;
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold text-gray-100">Choose Your Box</h2>
      
      <div className="flex gap-6">
        {boxes.map((box) => (
          <button
            key={box}
            onClick={() => play(box)}
            disabled={disabled || status !== "idle"}
            className={`
              relative w-32 h-32 rounded-2xl border-4 transition-all duration-300
              flex items-center justify-center text-6xl
              ${boxSelection === box 
                ? "border-yellow-400 bg-yellow-500/20 scale-110" 
                : "border-gray-600 bg-gray-800 hover:border-gray-400 hover:scale-105"
              }
              ${disabled || status !== "idle" 
                ? "opacity-50 cursor-not-allowed" 
                : "cursor-pointer"
              }
            `}
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/10 to-transparent" />
            <span className="relative z-10">🎁</span>
            <span className="absolute bottom-2 text-xs font-semibold text-gray-300">
              Mystery Box {box + 1}
            </span>
          </button>
        ))}
      </div>

      {status === "approving" && (
        <p className="text-sm text-yellow-400 animate-pulse">
          Approving USDC... Check your wallet
        </p>
      )}

      {status === "approved" && (
        <p className="text-sm text-blue-400 animate-pulse">
          Approval confirmed! Starting game...
        </p>
      )}

      {status === "playing" && (
        <p className="text-sm text-blue-400 animate-pulse">
          Playing game... Check your wallet
        </p>
      )}

      {status === "error" && (
        <div className="text-center">
          <p className="text-sm text-red-400 mb-2">
            Error playing game. Please try again.
          </p>
          <button
            onClick={reset}
            className="text-sm text-gray-400 hover:text-gray-300 underline"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
