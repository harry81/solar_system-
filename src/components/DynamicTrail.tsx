'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { PlanetData } from '@/data/planetData';
import * as THREE from 'three';

interface DynamicTrailProps {
  planet: PlanetData;
  maxLength?: number;
  fadeTime?: number;
}

interface TrailPoint {
  position: THREE.Vector3;
  timestamp: number;
}

export const DynamicTrail = ({ planet, maxLength = 50, fadeTime = 3000 }: DynamicTrailProps) => {
  const lineRef = useRef<THREE.Line>(null);
  const trailPoints = useRef<TrailPoint[]>([]);
  const planetRef = useRef<THREE.Object3D | null>(null);

  useFrame((state) => {
    const scene = state.scene;
    const currentTime = Date.now();

    // Find planet object
    if (!planetRef.current) {
      planetRef.current = scene.getObjectByName(`planet-${planet.name}`) || null;
    }

    if (!planetRef.current || !lineRef.current) return;

    const currentPosition = planetRef.current.position.clone();

    // Add new trail point if planet moved significantly
    const lastPoint = trailPoints.current[trailPoints.current.length - 1];
    if (!lastPoint || lastPoint.position.distanceTo(currentPosition) > 0.1) {
      trailPoints.current.push({
        position: currentPosition.clone(),
        timestamp: currentTime
      });
    }

    // Remove old points based on time and max length
    trailPoints.current = trailPoints.current.filter(point => 
      currentTime - point.timestamp < fadeTime
    );

    if (trailPoints.current.length > maxLength) {
      trailPoints.current = trailPoints.current.slice(-maxLength);
    }

    // Update line geometry
    if (trailPoints.current.length > 1) {
      const positions = new Float32Array(trailPoints.current.length * 3);
      const colors = new Float32Array(trailPoints.current.length * 3);
      
      trailPoints.current.forEach((point, index) => {
        // Position
        positions[index * 3] = point.position.x;
        positions[index * 3 + 1] = point.position.y;
        positions[index * 3 + 2] = point.position.z;

        // Fade color based on age
        const age = currentTime - point.timestamp;
        const opacity = Math.max(0, 1 - (age / fadeTime));
        const planetColor = new THREE.Color(planet.color);
        
        colors[index * 3] = planetColor.r * opacity;
        colors[index * 3 + 1] = planetColor.g * opacity;
        colors[index * 3 + 2] = planetColor.b * opacity;
      });

      // Update geometry attributes
      const geometry = lineRef.current.geometry;
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.color.needsUpdate = true;
    }
  });

  return (
    <primitive 
      object={new THREE.Line(
        new THREE.BufferGeometry(),
        new THREE.LineBasicMaterial({ 
          vertexColors: true,
          transparent: true, 
          opacity: 0.8 
        })
      )} 
      ref={lineRef}
    />
  );
};