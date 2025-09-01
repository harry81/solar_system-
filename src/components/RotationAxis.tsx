'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RotationAxisProps {
  planetRadius: number;
  axialTilt?: number; // degrees
  rotationSpeed: number;
}

export const RotationAxis = ({ 
  planetRadius, 
  axialTilt = 0, 
  rotationSpeed 
}: RotationAxisProps) => {
  const axisRef = useRef<THREE.Group>(null);
  const arrowRef = useRef<THREE.Group>(null);

  // Subtle rotation animation for the axis indicators
  useFrame((state, delta) => {
    if (arrowRef.current) {
      arrowRef.current.rotation.z += delta * Math.abs(rotationSpeed) * 0.5;
    }
  });

  const axisHeight = planetRadius * 3;
  const tiltRadians = (axialTilt * Math.PI) / 180;

  return (
    <group ref={axisRef} rotation={[0, 0, tiltRadians]}>
      {/* Rotation axis line */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, axisHeight, 8]} />
        <meshBasicMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.6}
        />
      </mesh>

      {/* North pole indicator */}
      <group ref={arrowRef} position={[0, axisHeight / 2 + 0.2, 0]}>
        <mesh>
          <coneGeometry args={[0.08, 0.2, 8]} />
          <meshBasicMaterial color="#00ff00" />
        </mesh>
        {/* North pole label */}
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* South pole indicator */}
      <group position={[0, -axisHeight / 2 - 0.2, 0]}>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.08, 0.2, 8]} />
          <meshBasicMaterial color="#ff4444" />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Rotation direction indicators */}
      {rotationSpeed !== 0 && (
        <group position={[0, planetRadius * 1.2, 0]}>
          <mesh>
            <torusGeometry args={[0.3, 0.02, 8, 16]} />
            <meshBasicMaterial 
              color={rotationSpeed > 0 ? "#ffff00" : "#ff8800"} 
              transparent 
              opacity={0.8}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};