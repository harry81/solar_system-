import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { PlanetData } from '@/data/planetData';
import * as THREE from 'three';

export const useCameraFocus = (selectedPlanet: PlanetData | null) => {
  const { camera, controls } = useThree();
  const previousPlanetRef = useRef<PlanetData | null>(null);

  useEffect(() => {
    if (!controls || !selectedPlanet) return;

    // Only focus if the planet selection actually changed
    if (previousPlanetRef.current?.name === selectedPlanet.name) return;
    
    previousPlanetRef.current = selectedPlanet;

    // Calculate optimal camera position for the selected planet
    const targetDistance = selectedPlanet.radius * 8; // Adjust zoom based on planet size
    const minDistance = 5;
    const maxDistance = 15;
    const distance = Math.max(minDistance, Math.min(maxDistance, targetDistance));

    // Calculate planet's current orbital position
    const currentTime = Date.now() * 0.001;
    const orbitAngle = currentTime * selectedPlanet.orbitSpeed;
    const planetX = Math.cos(orbitAngle) * selectedPlanet.orbitRadius;
    const planetZ = Math.sin(orbitAngle) * selectedPlanet.orbitRadius;

    // Position camera to look at the planet from a good angle
    const cameraOffset = new THREE.Vector3(distance * 0.7, distance * 0.5, distance * 0.7);
    const targetPosition = new THREE.Vector3(planetX, 0, planetZ);
    const cameraPosition = targetPosition.clone().add(cameraOffset);

    // Smooth camera transition
    const startPosition = camera.position.clone();
    const startTarget = 'target' in controls && controls.target ? (controls.target as THREE.Vector3).clone() : new THREE.Vector3();
    const duration = 2000; // 2 seconds
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeInOutCubic = (t: number) => 
        t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
      
      const easedProgress = easeInOutCubic(progress);

      // Interpolate camera position
      camera.position.lerpVectors(startPosition, cameraPosition, easedProgress);
      
      // Interpolate target (where camera looks)
      const currentTarget = new THREE.Vector3().lerpVectors(startTarget, targetPosition, easedProgress);
      if ('target' in controls && controls.target) {
        (controls.target as THREE.Vector3).copy(currentTarget);
      }
      
      if ('update' in controls && typeof controls.update === 'function') {
        controls.update();
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [selectedPlanet, camera, controls]);

  // Return to overview when no planet is selected
  useEffect(() => {
    if (selectedPlanet === null && controls) {
      previousPlanetRef.current = null;
      
      const overviewPosition = new THREE.Vector3(0, 20, 30);
      const overviewTarget = new THREE.Vector3(0, 0, 0);
      
      const startPosition = camera.position.clone();
      const startTarget = 'target' in controls && controls.target ? (controls.target as THREE.Vector3).clone() : new THREE.Vector3();
      const duration = 1500;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = progress * progress * (3 - 2 * progress); // Smoothstep

        camera.position.lerpVectors(startPosition, overviewPosition, easedProgress);
        const currentTarget = new THREE.Vector3().lerpVectors(startTarget, overviewTarget, easedProgress);
        if ('target' in controls && controls.target) {
          (controls.target as THREE.Vector3).copy(currentTarget);
        }
        
        if ('update' in controls && typeof controls.update === 'function') {
          controls.update();
        }

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    }
  }, [selectedPlanet, camera, controls]);
};