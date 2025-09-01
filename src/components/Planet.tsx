'use client';

import { useOrbitAnimation } from '@/hooks/useOrbitAnimation';
import { PlanetData } from '@/data/planetData';
import { ThreeEvent } from '@react-three/fiber';
import { Moon } from './Moon';
import { PlanetLabel } from './PlanetLabel';
import { RotationAxis } from './RotationAxis';
import * as THREE from 'three';

interface PlanetProps {
  data: PlanetData;
  onClick?: (planet: PlanetData) => void;
  isSelected?: boolean;
  showMoons?: boolean;
  showRotationAxis?: boolean;
}

export const Planet = ({ data, onClick, isSelected, showMoons = false, showRotationAxis = false }: PlanetProps) => {
  const groupRef = useOrbitAnimation(
    data.orbitRadius,
    data.orbitSpeed,
    data.rotationSpeed
  );

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onClick?.(data);
  };

  return (
    <group>
      {/* Planet and Saturn's rings group */}
      <group ref={groupRef} name={`planet-${data.name}`}>
        {/* Planet mesh */}
        <mesh 
          onClick={handleClick}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default';
          }}
        >
          <sphereGeometry args={[data.radius, 32, 32]} />
          <meshLambertMaterial 
            color={data.color}
            emissive={isSelected ? data.color : '#000000'}
            emissiveIntensity={isSelected ? 0.2 : 0}
          />
        </mesh>

        {/* Saturn's rings */}
        {data.name === 'Saturn' && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.2, 1.8, 32]} />
            <meshLambertMaterial
              color="#C4A484"
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        {/* Planet Label */}
        <PlanetLabel planet={data} />
        
        {/* Rotation Axis */}
        {showRotationAxis && (
          <RotationAxis
            planetRadius={data.radius}
            axialTilt={data.axialTilt}
            rotationSpeed={data.rotationSpeed}
          />
        )}
        
        {/* Moons */}
        {showMoons && data.moons && data.moons.map((moonData) => (
          <Moon 
            key={moonData.name}
            data={moonData}
            planetPosition={[0, 0, 0]}
          />
        ))}
      </group>

      {/* Orbit line */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[data.orbitRadius - 0.05, data.orbitRadius + 0.05, 64]} />
        <meshBasicMaterial 
          color={isSelected ? '#FFFFFF' : '#333333'} 
          transparent 
          opacity={isSelected ? 0.6 : 0.2}
        />
      </mesh>
    </group>
  );
};