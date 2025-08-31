'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSimulationSpeed } from '@/hooks/useSimulationSpeed';

interface MoonProps {
  parentRef: React.RefObject<THREE.Group | null>;
}

export const Moon = ({ parentRef }: MoonProps) => {
  const moonRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const speed = useSimulationSpeed(state => state.speed);

  useFrame((state, delta) => {
    if (!moonRef.current || !parentRef.current) return;

    timeRef.current += delta * speed;

    // Moon orbits Earth with a period that's much faster for visualization
    const moonOrbitSpeed = 12; // Much faster than real life for better visualization
    const moonOrbitRadius = 1.2; // Distance from Earth
    
    const moonAngle = timeRef.current * moonOrbitSpeed;
    
    // Position relative to Earth
    const earthPosition = parentRef.current.position;
    moonRef.current.position.x = earthPosition.x + Math.cos(moonAngle) * moonOrbitRadius;
    moonRef.current.position.z = earthPosition.z + Math.sin(moonAngle) * moonOrbitRadius;
    moonRef.current.position.y = earthPosition.y;
    
    // Moon rotation
    moonRef.current.rotation.y += delta * 0.1 * speed;
  });

  return (
    <mesh ref={moonRef}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshLambertMaterial color="#CCCCCC" />
    </mesh>
  );
};