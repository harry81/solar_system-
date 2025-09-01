'use client';

interface VisualizationControlsProps {
  showTrails: boolean;
  onToggleTrails: (show: boolean) => void;
  showComet: boolean;
  onToggleComet: (show: boolean) => void;
  showDistanceTool: boolean;
  onToggleDistanceTool: (show: boolean) => void;
  showMoons: boolean;
  onToggleMoons: (show: boolean) => void;
  showRotationAxis: boolean;
  onToggleRotationAxis: (show: boolean) => void;
  language: 'en' | 'ko';
  onToggleLanguage: () => void;
}

export const VisualizationControls = ({
  showTrails,
  onToggleTrails,
  showComet,
  onToggleComet,
  showDistanceTool,
  onToggleDistanceTool,
  showMoons,
  onToggleMoons,
  showRotationAxis,
  onToggleRotationAxis,
  language,
  onToggleLanguage,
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
<span>Motion Trails</span>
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
          
          <label className="flex items-center space-x-2 text-xs">
            <input
              type="checkbox"
              checked={showMoons}
              onChange={(e) => onToggleMoons(e.target.checked)}
              className="rounded"
            />
            <span>Jupiter Moons</span>
          </label>
          
          <label className="flex items-center space-x-2 text-xs">
            <input
              type="checkbox"
              checked={showRotationAxis}
              onChange={(e) => onToggleRotationAxis(e.target.checked)}
              className="rounded"
            />
            <span>Rotation Axes</span>
          </label>
          
          <hr className="border-white/20" />
          
          <button
            onClick={onToggleLanguage}
            className="flex items-center space-x-2 text-xs w-full p-2 hover:bg-white/10 rounded transition-colors"
          >
            <span>🌐</span>
            <span>{language === 'en' ? 'Korean Names' : '영어 이름'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};