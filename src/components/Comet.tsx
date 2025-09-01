'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSimulationSpeed } from '@/hooks/useSimulationSpeed';
import { useTimeTravel } from '@/hooks/useTimeTravel';
import * as THREE from 'three';

export const Comet = () => {
  const cometRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);
  
  const speed = useSimulationSpeed(state => state.speed);
  const timeOffset = useTimeTravel(state => state.timeOffset);

  // Comet orbital parameters (highly elliptical)
  const semiMajorAxis = 35; // Large orbit
  const eccentricity = 0.7; // Highly elliptical
  const orbitSpeed = 0.05; // Slower than planets

  // Generate tail particles
  const tailParticles = new Float32Array(200 * 3); // 200 particles
  const tailColors = new Float32Array(200 * 3);
  
  for (let i = 0; i < 200; i++) {
    tailParticles[i * 3] = 0;
    tailParticles[i * 3 + 1] = 0;
    tailParticles[i * 3 + 2] = 0;
    
    // Tail color gradient (blue to white)
    const intensity = (200 - i) / 200;
    tailColors[i * 3] = 0.5 + intensity * 0.5; // Red
    tailColors[i * 3 + 1] = 0.7 + intensity * 0.3; // Green
    tailColors[i * 3 + 2] = 1; // Blue
  }

  useFrame((state, delta) => {
    if (!cometRef.current || !tailRef.current) return;

    timeRef.current += delta * speed;
    const totalTime = timeRef.current + timeOffset * 0.1; // Slower time effect for comet

    // Calculate elliptical orbit position
    const meanAnomaly = totalTime * orbitSpeed;
    const eccentricAnomaly = meanAnomaly + eccentricity * Math.sin(meanAnomaly);
    
    const x = semiMajorAxis * (Math.cos(eccentricAnomaly) - eccentricity);
    const z = semiMajorAxis * Math.sqrt(1 - eccentricity * eccentricity) * Math.sin(eccentricAnomaly);
    
    cometRef.current.position.set(x, 0, z);

    // Calculate distance from sun for tail intensity
    const distanceFromSun = Math.sqrt(x * x + z * z);
    const tailIntensity = Math.max(0, 1 - distanceFromSun / 50);
    
    // Update tail particles to follow comet
    const positions = tailRef.current.geometry.attributes.position.array as Float32Array;
    const velocity = new THREE.Vector3(-x, 0, -z).normalize().multiplyScalar(tailIntensity * 2);
    
    for (let i = 0; i < 200; i++) {
      const offset = i * 0.1;
      positions[i * 3] = x - velocity.x * offset;
      positions[i * 3 + 1] = Math.sin(totalTime + i * 0.1) * tailIntensity * 0.5;
      positions[i * 3 + 2] = z - velocity.z * offset;
    }
    
    tailRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Rotate comet
    cometRef.current.rotation.y += delta * 2;
  });

  return (
    <group ref={cometRef}>
      {/* Comet nucleus */}
      <mesh>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial 
          color="#888888" 
          emissive="#444444" 
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Comet tail */}
      <points ref={tailRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[tailParticles, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[tailColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          vertexColors
          transparent
          opacity={0.6}
          sizeAttenuation={false}
        />
      </points>
    </group>
  );
};