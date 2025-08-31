'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSimulationSpeed } from '@/hooks/useSimulationSpeed';

export const AsteroidBelt = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const speed = useSimulationSpeed(state => state.speed);
  
  // Generate asteroid positions and data
  const asteroidData = useMemo(() => {
    const count = 200;
    const data = [];
    
    for (let i = 0; i < count; i++) {
      // Asteroid belt is between Mars (radius 18) and Jupiter (radius 25)
      const radius = 20 + Math.random() * 3; // Between 20 and 23
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const size = 0.02 + Math.random() * 0.03; // Small asteroids
      const rotationSpeed = (Math.random() - 0.5) * 0.02;
      
      data.push({
        position: [
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 0.5, // Slight vertical variation
          Math.sin(angle) * radius
        ],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ],
        scale: size,
        rotationSpeed
      });
    }
    
    return data;
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Update each asteroid's rotation
    asteroidData.forEach((asteroid, i) => {
      const matrix = new THREE.Matrix4();
      
      // Apply rotation
      asteroid.rotation[0] += asteroid.rotationSpeed * delta * speed;
      asteroid.rotation[1] += asteroid.rotationSpeed * delta * speed;
      asteroid.rotation[2] += asteroid.rotationSpeed * delta * speed;
      
      const quaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(...asteroid.rotation));
      matrix.compose(
        new THREE.Vector3(...asteroid.position),
        quaternion,
        new THREE.Vector3(asteroid.scale, asteroid.scale, asteroid.scale)
      );
      
      meshRef.current!.setMatrixAt(i, matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, asteroidData.length]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshLambertMaterial color="#8C6239" />
    </instancedMesh>
  );
};