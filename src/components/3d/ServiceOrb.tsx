import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { StudioLighting } from './StudioLighting';

const KnotCore: React.FC<{ color: string; reducedMotion: boolean }> = ({
  color,
  reducedMotion,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x += delta * 0.12;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.18;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.25} floatIntensity={0.45}>
      <group scale={0.95}>
        <mesh ref={meshRef}>
          <torusKnotGeometry args={[0.92, 0.28, 128, 24]} />
          <meshPhysicalMaterial
            color={color}
            roughness={0.08}
            metalness={0.14}
            transmission={0.82}
            thickness={1.4}
            ior={1.5}
            iridescence={0.5}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={wireRef} scale={1.55}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#A78BFA"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>
      </group>
    </Float>
  );
};

interface ServiceOrbProps {
  accentColor: string;
  reducedMotion: boolean;
  dpr: [number, number];
}

export const ServiceOrb: React.FC<ServiceOrbProps> = ({
  accentColor,
  reducedMotion,
  dpr,
}) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting intensity={0.95} />
      <KnotCore color={accentColor} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default ServiceOrb;

