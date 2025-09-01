'use client';

import { useState } from 'react';
import { useTimeTravel } from '@/hooks/useTimeTravel';

export const TimeControl = () => {
  const { timeOffset, setTimeOffset, resetTime } = useTimeTravel();
  const [isExpanded, setIsExpanded] = useState(false);

  const timePresets = [
    { label: '100 years ago', offset: -100 * 365.25 * 24 * 3600 },
    { label: '10 years ago', offset: -10 * 365.25 * 24 * 3600 },
    { label: '1 year ago', offset: -365.25 * 24 * 3600 },
    { label: '1 month ago', offset: -30 * 24 * 3600 },
    { label: 'Present', offset: 0 },
    { label: '1 month ahead', offset: 30 * 24 * 3600 },
    { label: '1 year ahead', offset: 365.25 * 24 * 3600 },
    { label: '10 years ahead', offset: 10 * 365.25 * 24 * 3600 },
    { label: '100 years ahead', offset: 100 * 365.25 * 24 * 3600 },
  ];

  const formatTimeOffset = (offset: number) => {
    if (offset === 0) return 'Present';
    
    const absOffset = Math.abs(offset);
    const years = absOffset / (365.25 * 24 * 3600);
    const direction = offset < 0 ? 'ago' : 'ahead';
    
    if (years >= 1) {
      return `${years.toFixed(1)} years ${direction}`;
    } else {
      const months = absOffset / (30 * 24 * 3600);
      return `${months.toFixed(1)} months ${direction}`;
    }
  };

  const handleSliderChange = (value: number) => {
    // Convert slider value (-100 to 100) to time offset in seconds
    // Range: -100 years to +100 years
    const maxOffset = 100 * 365.25 * 24 * 3600;
    const offset = (value / 100) * maxOffset;
    setTimeOffset(offset);
  };

  const getSliderValue = () => {
    const maxOffset = 100 * 365.25 * 24 * 3600;
    return (timeOffset / maxOffset) * 100;
  };

  return (
    <div className="absolute bottom-4 right-4">
      <div className="bg-black/80 text-white rounded-lg backdrop-blur-sm border border-white/20">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2 p-3 w-full text-left hover:bg-white/10 rounded-lg transition-colors"
        >
          <span className="text-sm font-medium">🕰️ Time Travel</span>
          <span className="text-xs text-white/70">{formatTimeOffset(timeOffset)}</span>
        </button>
        
        {isExpanded && (
          <div className="p-3 pt-0 space-y-3">
            {/* Time Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-white/70">
                <span>100 years ago</span>
                <span>100 years ahead</span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                step="1"
                value={getSliderValue()}
                onChange={(e) => handleSliderChange(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #ef4444 0%, #fbbf24 50%, #10b981 100%)`
                }}
              />
            </div>
            
            {/* Preset Buttons */}
            <div className="space-y-1">
              <div className="text-xs text-white/70 mb-2">Quick Presets:</div>
              <div className="grid grid-cols-3 gap-1">
                {timePresets.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setTimeOffset(preset.offset)}
                    className={`px-2 py-1 text-xs rounded transition-colors ${
                      Math.abs(timeOffset - preset.offset) < 1000
                        ? 'bg-blue-600 text-white'
                        : 'bg-white/10 hover:bg-white/20 text-white/80'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Reset Button */}
            <button
              onClick={resetTime}
              className="w-full bg-red-600/80 hover:bg-red-600 text-white text-xs py-2 px-3 rounded transition-colors"
            >
              Reset to Present
            </button>
          </div>
        )}
      </div>
    </div>
  );
};