'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { PlanetData } from '@/data/planetData';
import * as THREE from 'three';

interface DistanceMeasurerProps {
  planets: PlanetData[];
  isActive: boolean;
}

export const DistanceMeasurer = ({ planets, isActive }: DistanceMeasurerProps) => {
  const { camera, raycaster, scene } = useThree();
  const [selectedPlanets, setSelectedPlanets] = useState<{
    first: PlanetData | null;
    second: PlanetData | null;
  }>({ first: null, second: null });
  const [planetPositions, setPlanetPositions] = useState<Map<string, THREE.Vector3>>(new Map());
  const [distance, setDistance] = useState<number>(0);
  const [midPoint, setMidPoint] = useState<THREE.Vector3>(new THREE.Vector3());
  
  const lineRef = useRef<THREE.BufferGeometry>(null);
  const pointer = useRef(new THREE.Vector2());

  // Track planet positions in real-time
  useFrame(() => {
    if (!isActive) return;

    const positions = new Map<string, THREE.Vector3>();
    planets.forEach(planet => {
      const planetObject = scene.getObjectByName(`planet-${planet.name}`);
      if (planetObject) {
        positions.set(planet.name, planetObject.position.clone());
      }
    });
    setPlanetPositions(positions);

    // Update distance and line if both planets selected
    if (selectedPlanets.first && selectedPlanets.second) {
      const pos1 = positions.get(selectedPlanets.first.name);
      const pos2 = positions.get(selectedPlanets.second.name);
      
      if (pos1 && pos2) {
        const dist = pos1.distanceTo(pos2);
        setDistance(dist);
        setMidPoint(new THREE.Vector3().addVectors(pos1, pos2).multiplyScalar(0.5));
        
        // Update line geometry
        if (lineRef.current) {
          const positions = [pos1.x, pos1.y, pos1.z, pos2.x, pos2.y, pos2.z];
          lineRef.current.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        }
      }
    }
  });

  const handleClick = useCallback((event: MouseEvent) => {
    if (!isActive) return;

    pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer.current, camera);
    
    const planetObjects = planets.map(planet => scene.getObjectByName(`planet-${planet.name}`)).filter((obj): obj is THREE.Object3D => obj !== undefined);
    const intersects = raycaster.intersectObjects(planetObjects, true);

    if (intersects.length > 0) {
      const intersectedObject = intersects[0].object;
      let planetName = '';
      
      // Find the planet name from the intersected object
      let current = intersectedObject;
      while (current && !planetName) {
        if (current.name?.startsWith('planet-')) {
          planetName = current.name.replace('planet-', '');
          break;
        }
        current = current.parent as THREE.Object3D;
      }

      const planet = planets.find(p => p.name === planetName);
      if (planet) {
        if (!selectedPlanets.first) {
          setSelectedPlanets({ first: planet, second: null });
        } else if (!selectedPlanets.second && planet.name !== selectedPlanets.first.name) {
          setSelectedPlanets(prev => ({ ...prev, second: planet }));
        } else {
          // Reset selection and start over
          setSelectedPlanets({ first: planet, second: null });
        }
      }
    }
  }, [isActive, selectedPlanets.first, selectedPlanets.second, camera, raycaster, scene, planets]);

  useEffect(() => {
    if (isActive) {
      window.addEventListener('click', handleClick);
      return () => window.removeEventListener('click', handleClick);
    }
  }, [isActive, handleClick]);

  const resetSelection = () => {
    setSelectedPlanets({ first: null, second: null });
    setDistance(0);
  };

  const formatDistance = (dist: number) => {
    // Get real orbital distances for accurate calculation
    const getRealDistance = (planetName: string): number => {
      const distances: { [key: string]: number } = {
        'Mercury': 0.39, // AU from Sun
        'Venus': 0.72,
        'Earth': 1.0,
        'Mars': 1.52,
        'Jupiter': 5.2,
        'Saturn': 9.5,
        'Uranus': 19.2,
        'Neptune': 30.1
      };
      return distances[planetName] || 0;
    };

    // Calculate real distance if we have planet names
    if (selectedPlanets.first && selectedPlanets.second) {
      const dist1 = getRealDistance(selectedPlanets.first.name);
      const dist2 = getRealDistance(selectedPlanets.second.name);
      
      // For planets on same side of sun (minimum distance)
      const minDistance = Math.abs(dist2 - dist1);
      // For planets on opposite sides of sun (maximum distance)
      const maxDistance = dist1 + dist2;
      
      // Use current orbital positions to interpolate between min/max
      // This is a simplified calculation based on visual distance
      const visualRatio = dist / Math.max(selectedPlanets.first.orbitRadius + selectedPlanets.second.orbitRadius, 1);
      const realDistance = minDistance + (maxDistance - minDistance) * Math.min(visualRatio, 1);
      
      const kmDistance = realDistance * 149.6; // Convert AU to million km
      
      if (realDistance < 1) {
        return `${kmDistance.toFixed(0)} million km (${realDistance.toFixed(3)} AU)`;
      }
      return `${realDistance.toFixed(2)} AU (${kmDistance.toFixed(0)} million km)`;
    }
    
    // Fallback for other measurements
    const au = dist / 10;
    return `${au.toFixed(2)} AU`;
  };

  if (!isActive) return null;

  return (
    <>
      {/* Measurement line */}
      {selectedPlanets.first && selectedPlanets.second && (
        <line>
          <bufferGeometry ref={lineRef} />
          <lineBasicMaterial color="#00ff00" linewidth={2} />
        </line>
      )}

      {/* Distance display - Fixed position */}
      {selectedPlanets.first && selectedPlanets.second && distance > 0 && (
        <Html position={[0, 0, 0]} style={{ position: 'fixed', top: '80px', right: '20px', zIndex: 1000 }}>
          <div className="bg-green-900/90 text-green-200 px-4 py-3 rounded-lg text-sm font-medium backdrop-blur-sm border border-green-600/30 pointer-events-none min-w-[200px]">
            <div className="text-xs text-green-300 mb-2 text-center">
              Distance Measurement
            </div>
            <div className="text-center mb-2">
              <span className="text-yellow-300">{selectedPlanets.first.name}</span>
              <span className="text-green-300 mx-2">↔</span>
              <span className="text-yellow-300">{selectedPlanets.second.name}</span>
            </div>
            <div className="text-green-100 font-bold text-center text-lg">
              {formatDistance(distance)}
            </div>
          </div>
        </Html>
      )}

      {/* Selection indicators */}
      {selectedPlanets.first && (
        <Html position={planetPositions.get(selectedPlanets.first.name)?.toArray() || [0, 0, 0]} center>
          <div className="bg-yellow-500/80 text-black px-2 py-1 rounded text-xs font-bold pointer-events-none animate-pulse">
            1
          </div>
        </Html>
      )}

      {selectedPlanets.second && (
        <Html position={planetPositions.get(selectedPlanets.second.name)?.toArray() || [0, 0, 0]} center>
          <div className="bg-yellow-500/80 text-black px-2 py-1 rounded text-xs font-bold pointer-events-none animate-pulse">
            2
          </div>
        </Html>
      )}

      {/* Instructions UI */}
      {isActive && (
        <Html position={[0, -25, 0]} center>
          <div className="bg-black/80 text-white px-4 py-3 rounded-lg text-sm backdrop-blur-sm border border-white/20 max-w-sm">
            {!selectedPlanets.first ? (
              <p>Click on a planet to start measuring</p>
            ) : !selectedPlanets.second ? (
              <div>
                <p className="text-green-400 mb-1">Selected: {selectedPlanets.first.name}</p>
                <p>Click another planet to measure distance</p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-green-400">Measuring complete!</p>
                <button
                  onClick={resetSelection}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors"
                >
                  New Measurement
                </button>
              </div>
            )}
          </div>
        </Html>
      )}
    </>
  );
};