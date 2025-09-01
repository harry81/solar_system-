'use client';

import { useState } from 'react';
import { Html } from '@react-three/drei';
import { PlanetData } from '@/data/planetData';
import { useLanguage } from '@/hooks/useLanguage';

interface PlanetLabelProps {
  planet: PlanetData;
}

export const PlanetLabel = ({ planet }: PlanetLabelProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const language = useLanguage(state => state.language);
  
  const displayName = language === 'ko' && planet.nameKo ? planet.nameKo : planet.name;

  return (
    <>
      <mesh
        onPointerEnter={() => setIsVisible(true)}
        onPointerLeave={() => setIsVisible(false)}
      >
        <sphereGeometry args={[planet.radius + 0.1, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      
      {isVisible && (
        <Html
          position={[0, planet.radius + 1, 0]}
          center
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div className="bg-black/80 text-white px-2 py-1 rounded text-sm font-medium backdrop-blur-sm border border-white/20">
            {displayName}
          </div>
        </Html>
      )}
    </>
  );
};