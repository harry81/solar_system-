'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSimulationSpeed } from '@/hooks/useSimulationSpeed';

export const Sun = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const speed = useSimulationSpeed(state => state.speed);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1 * speed;
    }
  });

  return (
    <>
      {/* Sun mesh */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial 
          color="#FDB813" 
          emissive="#FDB813"
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Sun light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={2}
        distance={100}
        color="#FFFFFF"
      />
      
      {/* Ambient light for general illumination */}
      <ambientLight intensity={0.2} />
    </>
  );
};