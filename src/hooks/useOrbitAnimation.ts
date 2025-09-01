import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { useSimulationSpeed } from './useSimulationSpeed';
import { useTimeTravel } from './useTimeTravel';

export const useOrbitAnimation = (
  orbitRadius: number,
  orbitSpeed: number,
  rotationSpeed: number
) => {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const speed = useSimulationSpeed(state => state.speed);
  const timeOffset = useTimeTravel(state => state.timeOffset);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    timeRef.current += delta * speed;

    // Calculate orbital position with time offset
    const totalTime = timeRef.current + timeOffset;
    const orbitAngle = totalTime * orbitSpeed;
    groupRef.current.position.x = Math.cos(orbitAngle) * orbitRadius;
    groupRef.current.position.z = Math.sin(orbitAngle) * orbitRadius;

    // Apply planet rotation
    groupRef.current.rotation.y += rotationSpeed * speed;
  });

  return groupRef;
};