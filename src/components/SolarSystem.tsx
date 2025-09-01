'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { useState } from 'react';
import { Sun } from './Sun';
import { Planet } from './Planet';
import { InfoPanel } from './InfoPanel';
import { SpeedControl } from './SpeedControl';
import { Title } from './Title';
import { AsteroidBelt } from './AsteroidBelt';
import { CameraController } from './CameraController';
import { OrbitalTrail } from './OrbitalTrail';
import { Comet } from './Comet';
import { DistanceMeasurer } from './DistanceMeasurer';
import { VisualizationControls } from './VisualizationControls';
import { TimeControl } from './TimeControl';
import { planetsData, PlanetData } from '@/data/planetData';
import { useSimulationSpeed } from '@/hooks/useSimulationSpeed';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

export const SolarSystem = () => {
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [showTrails, setShowTrails] = useState(true);
  const [showComet, setShowComet] = useState(true);
  const [showDistanceTool, setShowDistanceTool] = useState(false);
  const speed = useSimulationSpeed(state => state.speed);
  const setSpeed = useSimulationSpeed(state => state.setSpeed);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    planetsData,
    selectedPlanet,
    setSelectedPlanet,
    speed,
    setSpeed
  });

  const handlePlanetClick = (planet: PlanetData) => {
    setSelectedPlanet(planet);
  };

  const handleCanvasClick = () => {
    setSelectedPlanet(null);
  };

  const handleSpeedChange = (speed: number) => {
    setSpeed(speed);
  };

  return (
    <div className="w-full h-screen bg-black relative">
      <Canvas
        camera={{ position: [0, 20, 30], fov: 75 }}
        onClick={handleCanvasClick}
      >
        {/* Background stars */}
        <Stars 
          radius={300} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
        />
        
        {/* Sun */}
        <Sun />
        
        {/* Planets */}
        {planetsData.map((planet) => (
          <Planet
            key={planet.name}
            data={planet}
            onClick={handlePlanetClick}
            isSelected={selectedPlanet?.name === planet.name}
          />
        ))}
        
        {/* Orbital Trails */}
        {showTrails && planetsData.map((planet) => (
          <OrbitalTrail
            key={`trail-${planet.name}`}
            planet={planet}
          />
        ))}
        
        {/* Comet */}
        {showComet && <Comet />}
        
        {/* Distance Measurer */}
        <DistanceMeasurer
          planets={planetsData}
          isActive={showDistanceTool}
        />
        
        {/* Asteroid Belt */}
        <AsteroidBelt />
        
        {/* Camera Controller */}
        <CameraController selectedPlanet={selectedPlanet} />
        
        {/* Controls */}
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          zoomSpeed={0.6}
          panSpeed={0.8}
          rotateSpeed={0.4}
          minDistance={10}
          maxDistance={100}
        />
      </Canvas>
      
      {/* Title */}
      <Title />
      
      {/* Speed Control */}
      <SpeedControl onSpeedChange={handleSpeedChange} />
      
      {/* Visualization Controls */}
      <VisualizationControls
        showTrails={showTrails}
        onToggleTrails={setShowTrails}
        showComet={showComet}
        onToggleComet={setShowComet}
        showDistanceTool={showDistanceTool}
        onToggleDistanceTool={setShowDistanceTool}
      />
      
      {/* Info Panel */}
      <InfoPanel 
        selectedPlanet={selectedPlanet} 
        onClose={() => setSelectedPlanet(null)} 
      />
      
      {/* Time Control */}
      <TimeControl />
      
      {/* Controls Info */}
      <div className="absolute bottom-4 left-4 text-white/60 text-sm max-w-md">
        <p>Mouse: Drag to rotate | Wheel: Zoom | Click planets for info</p>
        <p className="mt-1">Keys: ←→ Navigate | Space: Pause | ESC: Overview | H: Help</p>
      </div>
    </div>
  );
};