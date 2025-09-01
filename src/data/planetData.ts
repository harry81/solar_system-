export interface PlanetData {
  name: string;
  nameKo?: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number;
  rotationSpeed: number;
  axialTilt?: number; // degrees
  color: string;
  description: string;
  distanceFromSun: string;
  diameter: string;
  dayLength: string;
  yearLength: string;
  moons?: MoonData[];
}

export interface MoonData {
  name: string;
  nameKo?: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number;
  color: string;
}

export const planetsData: PlanetData[] = [
  {
    name: "Mercury",
    nameKo: "수성",
    radius: 0.3,
    orbitRadius: 8,
    orbitSpeed: 4.15,
    rotationSpeed: 0.01,
    axialTilt: 0.034, // 거의 수직
    color: "#B8A082",
    description: "The smallest planet and closest to the Sun",
    distanceFromSun: "57.9 million km",
    diameter: "4,879 km",
    dayLength: "59 Earth days",
    yearLength: "88 Earth days"
  },
  {
    name: "Venus",
    nameKo: "금성",
    radius: 0.45,
    orbitRadius: 11,
    orbitSpeed: 1.62,
    rotationSpeed: -0.004,
    axialTilt: 177.36, // 역자전
    color: "#FFD700",
    description: "The hottest planet with thick, toxic atmosphere",
    distanceFromSun: "108.2 million km",
    diameter: "12,104 km",
    dayLength: "243 Earth days",
    yearLength: "225 Earth days"
  },
  {
    name: "Earth",
    nameKo: "지구",
    radius: 0.5,
    orbitRadius: 14,
    orbitSpeed: 1.0,
    rotationSpeed: 0.02,
    axialTilt: 23.44, // 계절의 원인
    color: "#87CEEB",
    description: "Our home planet with water and life",
    distanceFromSun: "149.6 million km",
    diameter: "12,756 km",
    dayLength: "24 hours",
    yearLength: "365.25 days"
  },
  {
    name: "Mars",
    nameKo: "화성",
    radius: 0.35,
    orbitRadius: 18,
    orbitSpeed: 0.53,
    rotationSpeed: 0.018,
    axialTilt: 25.19, // 지구와 유사
    color: "#FF6347",
    description: "The Red Planet with polar ice caps",
    distanceFromSun: "227.9 million km",
    diameter: "6,792 km",
    dayLength: "24.6 hours",
    yearLength: "687 Earth days"
  },
  {
    name: "Jupiter",
    nameKo: "목성",
    radius: 1.2,
    orbitRadius: 25,
    orbitSpeed: 0.084,
    rotationSpeed: 0.04,
    axialTilt: 3.13, // 거의 수직
    color: "#FFA500",
    description: "The largest planet with a Great Red Spot",
    distanceFromSun: "778.5 million km",
    diameter: "142,984 km",
    dayLength: "9.9 hours",
    yearLength: "11.8 Earth years",
    moons: [
      {
        name: "Io",
        nameKo: "이오",
        radius: 0.08, // 상대적으로 작게 조정
        orbitRadius: 1.8, // 5.9 Jupiter radii (scaled down)
        orbitSpeed: 3.5, // 빠른 공전
        color: "#FFFF99"
      },
      {
        name: "Europa",
        nameKo: "유로파",
        radius: 0.07,
        orbitRadius: 2.2, // 9.4 Jupiter radii (scaled)
        orbitSpeed: 2.1,
        color: "#E6E6FA"
      },
      {
        name: "Ganymede",
        nameKo: "가니메데",
        radius: 0.1, // 가장 큰 달
        orbitRadius: 2.8, // 15.0 Jupiter radii (scaled)
        orbitSpeed: 1.2,
        color: "#D3D3D3"
      },
      {
        name: "Callisto",
        nameKo: "칼리스토",
        radius: 0.09,
        orbitRadius: 3.5, // 26.3 Jupiter radii (scaled)
        orbitSpeed: 0.6,
        color: "#696969"
      }
    ]
  },
  {
    name: "Saturn",
    nameKo: "토성",
    radius: 1.0,
    orbitRadius: 32,
    orbitSpeed: 0.034,
    rotationSpeed: 0.038,
    axialTilt: 26.73, // 고리가 보이는 이유
    color: "#FFE4B5",
    description: "Known for its prominent ring system",
    distanceFromSun: "1.432 billion km",
    diameter: "120,536 km",
    dayLength: "10.7 hours",
    yearLength: "29.4 Earth years"
  },
  {
    name: "Uranus",
    nameKo: "천왕성",
    radius: 0.8,
    orbitRadius: 40,
    orbitSpeed: 0.012,
    rotationSpeed: -0.03,
    axialTilt: 97.77, // 옆으로 누워있음
    color: "#87CEEB",
    description: "An ice giant that rotates on its side",
    distanceFromSun: "2.867 billion km",
    diameter: "51,118 km",
    dayLength: "17.2 hours",
    yearLength: "83.7 Earth years"
  },
  {
    name: "Neptune",
    nameKo: "해왕성",
    radius: 0.75,
    orbitRadius: 48,
    orbitSpeed: 0.006,
    rotationSpeed: 0.032,
    axialTilt: 28.32,
    color: "#6495ED",
    description: "The windiest planet in our solar system",
    distanceFromSun: "4.515 billion km",
    diameter: "49,528 km",
    dayLength: "16.1 hours",
    yearLength: "163.7 Earth years"
  }
];