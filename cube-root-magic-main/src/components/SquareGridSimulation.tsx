import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { Group, Vector3 } from 'three';

interface GridCubeProps {
  position: [number, number, number];
  color: string;
  delay: number;
}

const GridCube: React.FC<GridCubeProps> = ({ position, color, delay }) => {
  const meshRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      meshRef.current.scale.setScalar(
        0.8 + Math.sin(time * 2 + delay) * 0.1 + (hovered ? 0.2 : 0)
      );
      meshRef.current.rotation.y = time * 0.5;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={hovered ? 0.9 : 0.7}
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  );
};

interface SquareGridProps {
  number: number;
}

const SquareGrid: React.FC<SquareGridProps> = ({ number }) => {
  const groupRef = useRef<Group>(null);
  const cubes = [];

  // Create grid pattern for square
  for (let i = 0; i < number; i++) {
    for (let j = 0; j < number; j++) {
      const x = i - (number - 1) / 2;
      const z = j - (number - 1) / 2;
      const delay = (i + j) * 0.1;

      cubes.push(
        <GridCube
          key={`${i}-${j}`}
          position={[x, 0, z]}
          color={`hsl(${200 + i * 10 + j * 5}, 70%, 60%)`}
          delay={delay}
        />
      );
    }
  }

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {cubes}
      <Text
        position={[0, number / 2 + 1, 0]}
        fontSize={0.8}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {number}² = {number * number}
      </Text>
    </group>
  );
};

interface Props {
  number: number;
}

const Scene: React.FC<Props> = ({ number }) => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff6b6b" />

      {/* Main Grid */}
      <SquareGrid number={number} />

      {/* Additional info text */}

      <Text
        position={[0, -number / 2 - 2, 0]}
        fontSize={0.6}
        color="#a0a0a0"
        anchorX="center"
        anchorY="middle"
      // font="https://fonts.gstatic.com/s/notosansbengali/v15/AlZy5VF3JPZ8Z5DDlTQyvuzXH5WqBNZ9ifUJw.ttf"
      >
        {number} × {number} = {number * number}
      </Text>

      {/* Controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
    </>
  );
};

const SquareGridSimulation: React.FC<Props> = ({ number }) => {
  return (
    <div className="w-full h-[600px] bg-gradient-to-b from-slate-900 to-slate-800 rounded-xl overflow-hidden">
      <Canvas
        camera={{ position: [8, 8, 8], fov: 50 }}
        style={{ background: 'linear-gradient(to bottom, #0f172a, #1e293b)' }}
      >
        <Scene number={number} />
      </Canvas>
    </div>
  );
};

export default SquareGridSimulation;