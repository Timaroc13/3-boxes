"use client";

import { useJackpotProbability } from "@/hooks/useGameContract";

export function ProbabilityMeter() {
  const { probability } = useJackpotProbability();

  const probabilityPercent = probability ? Number(probability) / 100 : 0.05;
  const maxProbability = 0.5;
  const progressPercent = (probabilityPercent / maxProbability) * 100;

  return (
    <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm text-gray-400">Grand Prize Probability</p>
        <p className="text-2xl font-bold text-yellow-400">
          {probabilityPercent.toFixed(2)}%
        </p>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Increases +0.01% per play • Max {maxProbability}%
      </p>
    </div>
  );
}
