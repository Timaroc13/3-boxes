"use client";

import { usePlayerState } from "@/hooks/useGameContract";
import { useEffect, useState } from "react";

export function CooldownTimer() {
  const { isInCooldown, cooldownEndTime, playsRemaining } = usePlayerState();
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    if (!isInCooldown || !cooldownEndTime) {
      setTimeLeft("");
      return;
    }

    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const end = Number(cooldownEndTime);
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft("");
        clearInterval(interval);
        return;
      }

      const minutes = Math.floor(diff / 60);
      const seconds = diff % 60;
      setTimeLeft(`${minutes}:${seconds.toString().padStart(2, "0")}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [isInCooldown, cooldownEndTime]);

  if (!isInCooldown) {
    return (
      <div className="bg-green-900/30 border border-green-500/50 rounded-xl p-4 text-center">
        <p className="text-green-400 font-semibold">Ready to Play!</p>
        <p className="text-sm text-gray-400 mt-1">
          {playsRemaining ? `${playsRemaining}/10 plays remaining` : ""}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-orange-900/30 border border-orange-500/50 rounded-xl p-4 text-center">
      <p className="text-orange-400 font-semibold">Cooldown Active</p>
      <p className="text-2xl font-mono text-orange-300 mt-2">{timeLeft}</p>
      <p className="text-xs text-gray-400 mt-1">
        {playsRemaining ? `${playsRemaining}/10 plays remaining this hour` : ""}
      </p>
    </div>
  );
}
