'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { PlanetData } from '@/data/planetData';
import { useSimulationSpeed } from '@/hooks/useSimulationSpeed';
import { useTimeTravel } from '@/hooks/useTimeTravel';
import * as THREE from 'three';

interface OrbitalTrailProps {
  planet: PlanetData;
}

export const OrbitalTrail = ({ planet }: OrbitalTrailProps) => {
  const trailRef = useRef<THREE.Line>(null);
  const positionsRef = useRef<Float32Array | undefined>(undefined);
  const indexRef = useRef(0);
  const timeRef = useRef(0);
  
  const speed = useSimulationSpeed(state => state.speed);
  const timeOffset = useTimeTravel(state => state.timeOffset);

  const maxPoints = 1000; // Number of trail points

  useEffect(() => {
    // Initialize trail positions
    positionsRef.current = new Float32Array(maxPoints * 3);
    
    // Pre-populate trail with orbital path
    for (let i = 0; i < maxPoints; i++) {
      const angle = (i / maxPoints) * Math.PI * 2;
      const x = Math.cos(angle) * planet.orbitRadius;
      const z = Math.sin(angle) * planet.orbitRadius;
      
      positionsRef.current[i * 3] = x;
      positionsRef.current[i * 3 + 1] = 0;
      positionsRef.current[i * 3 + 2] = z;
    }
  }, [planet.orbitRadius]);

  useFrame((state, delta) => {
    if (!trailRef.current || !positionsRef.current) return;

    timeRef.current += delta * speed;
    const totalTime = timeRef.current + timeOffset;

    // Calculate current planet position
    const orbitAngle = totalTime * planet.orbitSpeed;
    const x = Math.cos(orbitAngle) * planet.orbitRadius;
    const z = Math.sin(orbitAngle) * planet.orbitRadius;

    // Update trail positions
    const currentIndex = Math.floor(totalTime * planet.orbitSpeed * 100) % maxPoints;
    indexRef.current = currentIndex;

    // Add current position to trail
    positionsRef.current[currentIndex * 3] = x;
    positionsRef.current[currentIndex * 3 + 1] = 0;
    positionsRef.current[currentIndex * 3 + 2] = z;

    // Update the geometry
    if (trailRef.current.geometry.attributes.position && positionsRef.current) {
      const positionAttribute = trailRef.current.geometry.attributes.position;
      for (let i = 0; i < positionsRef.current.length; i++) {
        (positionAttribute.array as Float32Array)[i] = positionsRef.current[i];
      }
      positionAttribute.needsUpdate = true;
    }
  });

  const trailColor = new THREE.Color(planet.color).multiplyScalar(0.5);

  return (
    <primitive 
      object={new THREE.Line(
        new THREE.BufferGeometry().setAttribute(
          'position', 
          new THREE.BufferAttribute(positionsRef.current || new Float32Array(maxPoints * 3), 3)
        ),
        new THREE.LineBasicMaterial({ 
          color: trailColor, 
          transparent: true, 
          opacity: 0.3 
        })
      )} 
      ref={trailRef}
    />
  );
};