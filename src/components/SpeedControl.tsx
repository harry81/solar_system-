'use client';

import { useState } from 'react';

interface SpeedControlProps {
  onSpeedChange: (speed: number) => void;
}

export const SpeedControl = ({ onSpeedChange }: SpeedControlProps) => {
  const [speed, setSpeed] = useState(1);

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
    onSpeedChange(newSpeed);
  };

  return (
    <div className="absolute top-4 left-4 bg-black/80 text-white p-4 rounded-lg backdrop-blur-sm border border-white/20">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Simulation Speed</label>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={speed}
          onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
          className="w-32 accent-blue-500"
        />
        <div className="text-xs text-center text-white/60">
          {speed === 0 ? 'Paused' : `${speed}x`}
        </div>
      </div>
    </div>
  );
};