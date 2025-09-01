'use client';

import { useRef } from 'react';
import { Html } from '@react-three/drei';
import { MoonData } from '@/data/planetData';
import { useOrbitAnimation } from '@/hooks/useOrbitAnimation';
import { useLanguage } from '@/hooks/useLanguage';
import * as THREE from 'three';

interface MoonProps {
  data: MoonData;
  planetPosition: [number, number, number];
}

export const Moon = ({ data, planetPosition }: MoonProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useOrbitAnimation(data.orbitRadius, data.orbitSpeed, 0.5);
  const language = useLanguage(state => state.language);

  const displayName = language === 'ko' && data.nameKo ? data.nameKo : data.name;

  return (
    <group position={planetPosition}>
      <group ref={groupRef} name={`moon-${data.name}`}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[data.radius, 16, 16]} />
          <meshStandardMaterial 
            color={data.color}
            emissive={data.color}
            emissiveIntensity={0.1}
          />
        </mesh>
        
        {/* Moon label */}
        <Html position={[0, data.radius + 0.5, 0]} center>
          <div className="bg-black/70 text-white text-xs px-2 py-1 rounded pointer-events-none whitespace-nowrap">
            {displayName}
          </div>
        </Html>
      </group>
    </group>
  );
};