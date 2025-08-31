import { useEffect } from 'react';
import { PlanetData } from '@/data/planetData';

interface UseKeyboardShortcutsProps {
  planetsData: PlanetData[];
  selectedPlanet: PlanetData | null;
  setSelectedPlanet: (planet: PlanetData | null) => void;
  speed: number;
  setSpeed: (speed: number) => void;
}

export const useKeyboardShortcuts = ({
  planetsData,
  selectedPlanet,
  setSelectedPlanet,
  speed,
  setSpeed
}: UseKeyboardShortcutsProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input field
      if (event.target instanceof HTMLInputElement) return;

      switch (event.key.toLowerCase()) {
        case 'escape':
          // Deselect planet and return to overview
          setSelectedPlanet(null);
          break;
          
        case ' ':
          // Space bar: pause/unpause simulation
          event.preventDefault();
          setSpeed(speed === 0 ? 1 : 0);
          break;
          
        case 'arrowleft':
          // Previous planet
          event.preventDefault();
          if (selectedPlanet) {
            const currentIndex = planetsData.findIndex(p => p.name === selectedPlanet.name);
            const prevIndex = currentIndex > 0 ? currentIndex - 1 : planetsData.length - 1;
            setSelectedPlanet(planetsData[prevIndex]);
          } else {
            setSelectedPlanet(planetsData[planetsData.length - 1]);
          }
          break;
          
        case 'arrowright':
          // Next planet
          event.preventDefault();
          if (selectedPlanet) {
            const currentIndex = planetsData.findIndex(p => p.name === selectedPlanet.name);
            const nextIndex = currentIndex < planetsData.length - 1 ? currentIndex + 1 : 0;
            setSelectedPlanet(planetsData[nextIndex]);
          } else {
            setSelectedPlanet(planetsData[0]);
          }
          break;
          
        case '+':
        case '=':
          // Increase speed
          event.preventDefault();
          setSpeed(Math.min(5, speed + 0.5));
          break;
          
        case '-':
        case '_':
          // Decrease speed
          event.preventDefault();
          setSpeed(Math.max(0, speed - 0.5));
          break;
          
        case 'r':
          // Reset speed to normal
          event.preventDefault();
          setSpeed(1);
          break;
          
        case 'h':
        case '?':
          // Show help (could expand this later)
          event.preventDefault();
          console.log(`
🌟 Solar System Keyboard Shortcuts:
• ESC - Return to overview
• SPACE - Pause/unpause simulation
• ← → - Navigate between planets
• + - - Increase/decrease speed
• R - Reset speed to normal
• H - Show this help
• Number keys 1-8 - Select specific planets
          `);
          break;
      }

      // Number keys 1-8 for direct planet selection
      const numKey = parseInt(event.key);
      if (numKey >= 1 && numKey <= 8) {
        event.preventDefault();
        setSelectedPlanet(planetsData[numKey - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [planetsData, selectedPlanet, setSelectedPlanet, speed, setSpeed]);
};