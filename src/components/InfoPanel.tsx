'use client';

import { PlanetData } from '@/data/planetData';

interface InfoPanelProps {
  selectedPlanet: PlanetData | null;
  onClose: () => void;
}

export const InfoPanel = ({ selectedPlanet, onClose }: InfoPanelProps) => {
  if (!selectedPlanet) return null;

  return (
    <div className="absolute top-4 right-4 w-80 bg-black/80 text-white p-6 rounded-lg backdrop-blur-sm border border-white/20">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{selectedPlanet.name}</h2>
        <button
          onClick={onClose}
          className="text-white/60 hover:text-white transition-colors text-xl"
        >
          ×
        </button>
      </div>
      
      <p className="text-white/80 mb-4">{selectedPlanet.description}</p>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-white/60">Distance from Sun:</span>
          <span>{selectedPlanet.distanceFromSun}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Diameter:</span>
          <span>{selectedPlanet.diameter}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Day Length:</span>
          <span>{selectedPlanet.dayLength}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/60">Year Length:</span>
          <span>{selectedPlanet.yearLength}</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/20">
        <p className="text-xs text-white/60">
          Click anywhere to close or select another planet
        </p>
      </div>
    </div>
  );
};