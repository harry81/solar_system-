export interface PlanetData {
  name: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number;
  rotationSpeed: number;
  color: string;
  description: string;
  distanceFromSun: string;
  diameter: string;
  dayLength: string;
  yearLength: string;
}

export const planetsData: PlanetData[] = [
  {
    name: "Mercury",
    radius: 0.3,
    orbitRadius: 8,
    orbitSpeed: 4.15,
    rotationSpeed: 0.01,
    color: "#8C7853",
    description: "The smallest planet and closest to the Sun",
    distanceFromSun: "57.9 million km",
    diameter: "4,879 km",
    dayLength: "59 Earth days",
    yearLength: "88 Earth days"
  },
  {
    name: "Venus",
    radius: 0.45,
    orbitRadius: 11,
    orbitSpeed: 1.62,
    rotationSpeed: -0.004,
    color: "#FFC649",
    description: "The hottest planet with thick, toxic atmosphere",
    distanceFromSun: "108.2 million km",
    diameter: "12,104 km",
    dayLength: "243 Earth days",
    yearLength: "225 Earth days"
  },
  {
    name: "Earth",
    radius: 0.5,
    orbitRadius: 14,
    orbitSpeed: 1.0,
    rotationSpeed: 0.02,
    color: "#6B93D6",
    description: "Our home planet with water and life",
    distanceFromSun: "149.6 million km",
    diameter: "12,756 km",
    dayLength: "24 hours",
    yearLength: "365.25 days"
  },
  {
    name: "Mars",
    radius: 0.35,
    orbitRadius: 18,
    orbitSpeed: 0.53,
    rotationSpeed: 0.018,
    color: "#CD5C5C",
    description: "The Red Planet with polar ice caps",
    distanceFromSun: "227.9 million km",
    diameter: "6,792 km",
    dayLength: "24.6 hours",
    yearLength: "687 Earth days"
  },
  {
    name: "Jupiter",
    radius: 1.2,
    orbitRadius: 25,
    orbitSpeed: 0.084,
    rotationSpeed: 0.04,
    color: "#D8CA9D",
    description: "The largest planet with a Great Red Spot",
    distanceFromSun: "778.5 million km",
    diameter: "142,984 km",
    dayLength: "9.9 hours",
    yearLength: "11.8 Earth years"
  },
  {
    name: "Saturn",
    radius: 1.0,
    orbitRadius: 32,
    orbitSpeed: 0.034,
    rotationSpeed: 0.038,
    color: "#FAD5A5",
    description: "Known for its prominent ring system",
    distanceFromSun: "1.432 billion km",
    diameter: "120,536 km",
    dayLength: "10.7 hours",
    yearLength: "29.4 Earth years"
  },
  {
    name: "Uranus",
    radius: 0.8,
    orbitRadius: 40,
    orbitSpeed: 0.012,
    rotationSpeed: -0.03,
    color: "#4FD0E3",
    description: "An ice giant that rotates on its side",
    distanceFromSun: "2.867 billion km",
    diameter: "51,118 km",
    dayLength: "17.2 hours",
    yearLength: "83.7 Earth years"
  },
  {
    name: "Neptune",
    radius: 0.75,
    orbitRadius: 48,
    orbitSpeed: 0.006,
    rotationSpeed: 0.032,
    color: "#4B70DD",
    description: "The windiest planet in our solar system",
    distanceFromSun: "4.515 billion km",
    diameter: "49,528 km",
    dayLength: "16.1 hours",
    yearLength: "163.7 Earth years"
  }
];