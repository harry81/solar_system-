'use client';

export const Title = () => {
  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white z-10">
      <h1 className="text-3xl font-bold text-center mb-2 bg-black/50 px-6 py-2 rounded-lg backdrop-blur-sm">
        Solar System Simulation
      </h1>
      <p className="text-sm text-center text-white/70 bg-black/30 px-4 py-1 rounded backdrop-blur-sm">
        Interactive 3D model of our solar system
      </p>
    </div>
  );
};