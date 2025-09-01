import { useEffect } from 'react';
import { PlanetData } from '@/data/planetData';

interface UseKeyboardShortcutsProps {
  planetsData: PlanetData[];
  selectedPlanet: PlanetData | null;
  setSelectedPlanet: (planet: PlanetData | null) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  // Visualization flags
  showTrails: boolean;
  setShowTrails: (show: boolean) => void;
  showComet: boolean;
  setShowComet: (show: boolean) => void;
  showDistanceTool: boolean;
  setShowDistanceTool: (show: boolean) => void;
  showMoons: boolean;
  setShowMoons: (show: boolean) => void;
  showRotationAxis: boolean;
  setShowRotationAxis: (show: boolean) => void;
  toggleLanguage: () => void;
}

export const useKeyboardShortcuts = ({
  planetsData,
  selectedPlanet,
  setSelectedPlanet,
  speed,
  setSpeed,
  showTrails,
  setShowTrails,
  showComet,
  setShowComet,
  showDistanceTool,
  setShowDistanceTool,
  showMoons,
  setShowMoons,
  showRotationAxis,
  setShowRotationAxis,
  toggleLanguage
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
          
        // Vim-style speed controls
        case 'j':
          // j - Decrease speed (vim down)
          event.preventDefault();
          setSpeed(Math.max(0, speed - 0.5));
          break;
          
        case 'k':
          // k - Increase speed (vim up)
          event.preventDefault();
          setSpeed(Math.min(5, speed + 0.5));
          break;
          
        case 'h':
          // h - Previous planet (vim left) 
          event.preventDefault();
          if (selectedPlanet) {
            const currentIndex = planetsData.findIndex(p => p.name === selectedPlanet.name);
            const prevIndex = currentIndex > 0 ? currentIndex - 1 : planetsData.length - 1;
            setSelectedPlanet(planetsData[prevIndex]);
          } else {
            setSelectedPlanet(planetsData[planetsData.length - 1]);
          }
          break;
          
        case 'l':
          // l - Next planet (vim right)
          event.preventDefault();
          if (selectedPlanet) {
            const currentIndex = planetsData.findIndex(p => p.name === selectedPlanet.name);
            const nextIndex = currentIndex < planetsData.length - 1 ? currentIndex + 1 : 0;
            setSelectedPlanet(planetsData[nextIndex]);
          } else {
            setSelectedPlanet(planetsData[0]);
          }
          break;
          
        // Visualization toggles
        case 't':
          // t - Toggle motion trails
          event.preventDefault();
          setShowTrails(!showTrails);
          break;
          
        case 'c':
          // c - Toggle comet
          event.preventDefault();
          setShowComet(!showComet);
          break;
          
        case 'd':
          // d - Toggle distance tool
          event.preventDefault();
          setShowDistanceTool(!showDistanceTool);
          break;
          
        case 'm':
          // m - Toggle moons
          event.preventDefault();
          setShowMoons(!showMoons);
          break;
          
        case 'a':
          // a - Toggle rotation axes
          event.preventDefault();
          setShowRotationAxis(!showRotationAxis);
          break;
          
        case 'i':
          // i - Toggle language (international)
          event.preventDefault();
          toggleLanguage();
          break;
          
        case '?':
          // Show help
          event.preventDefault();
          console.log(`
🌟 Solar System Keyboard Shortcuts:

Navigation:
• ESC - Return to overview
• h/l - Previous/next planet (vim style)
• ← → - Previous/next planet (arrows)
• Number keys 1-8 - Select specific planets

Speed Control (Vim style):
• j - Decrease speed (down)
• k - Increase speed (up)  
• + - - Increase/decrease speed
• SPACE - Pause/unpause simulation
• r - Reset speed to normal

Visualization:
• t - Toggle motion trails
• c - Toggle comet
• d - Toggle distance tool
• m - Toggle Jupiter moons
• a - Toggle rotation axes
• i - Toggle language (한국어/English)

Help:
• ? - Show this help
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
  }, [
    planetsData, selectedPlanet, setSelectedPlanet, speed, setSpeed,
    showTrails, setShowTrails, showComet, setShowComet,
    showDistanceTool, setShowDistanceTool, showMoons, setShowMoons,
    showRotationAxis, setShowRotationAxis, toggleLanguage
  ]);
};