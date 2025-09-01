'use client';

interface VisualizationControlsProps {
  showTrails: boolean;
  onToggleTrails: (show: boolean) => void;
  showComet: boolean;
  onToggleComet: (show: boolean) => void;
  showDistanceTool: boolean;
  onToggleDistanceTool: (show: boolean) => void;
}

export const VisualizationControls = ({
  showTrails,
  onToggleTrails,
  showComet,
  onToggleComet,
  showDistanceTool,
  onToggleDistanceTool,
}: VisualizationControlsProps) => {
  return (
    <div className="absolute top-4 right-4 space-y-2">
      <div className="bg-black/80 text-white p-3 rounded-lg backdrop-blur-sm border border-white/20">
        <h3 className="text-sm font-medium mb-2">Visualization</h3>
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-xs">
            <input
              type="checkbox"
              checked={showTrails}
              onChange={(e) => onToggleTrails(e.target.checked)}
              className="rounded"
            />
            <span>Orbital Trails</span>
          </label>
          
          <label className="flex items-center space-x-2 text-xs">
            <input
              type="checkbox"
              checked={showComet}
              onChange={(e) => onToggleComet(e.target.checked)}
              className="rounded"
            />
            <span>Comet</span>
          </label>
          
          <label className="flex items-center space-x-2 text-xs">
            <input
              type="checkbox"
              checked={showDistanceTool}
              onChange={(e) => onToggleDistanceTool(e.target.checked)}
              className="rounded"
            />
            <span>Distance Tool</span>
          </label>
        </div>
      </div>
    </div>
  );
};