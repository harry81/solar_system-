'use client';

import { PlanetData } from '@/data/planetData';
import { useCameraFocus } from '@/hooks/useCameraFocus';

interface CameraControllerProps {
  selectedPlanet: PlanetData | null;
}

export const CameraController = ({ selectedPlanet }: CameraControllerProps) => {
  useCameraFocus(selectedPlanet);
  return null;
};