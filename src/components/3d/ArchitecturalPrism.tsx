import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { StudioLighting } from './StudioLighting';

const ArchitecturalSculpture: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.16;
      outerRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.3;
      innerRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={outerRef} scale={1.12}>
        {/* Stacked architectural glass slabs */}
        {[-0.85, 0, 0.85].map((y, idx) => (
          <mesh
            key={idx}
            position={[0, y, 0]}
            rotation={[0, (idx * Math.PI) / 6, 0]}
            scale={[1.55 - idx * 0.18, 0.22, 1.55 - idx * 0.18]}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshPhysicalMaterial
              color={idx === 1 ? '#A78BFA' : '#C4B5FD'}
              roughness={0.08}
              metalness={0.12}
              transmission={0.85}
              thickness={1.1}
              ior={1.48}
              clearcoat={1}
            />
          </mesh>
        ))}

        {/* Vertical glass columns */}
        {[
          [-0.65, -0.65],
          [0.65, -0.65],
          [-0.65, 0.65],
          [0.65, 0.65],
        ].map(([x, z], idx) => (
          <mesh key={idx} position={[x, 0, z]}>
            <cylinderGeometry args={[0.045, 0.045, 2.25, 16]} />
            <meshStandardMaterial color="#E0E7FF" metalness={0.85} roughness={0.18} />
          </mesh>
        ))}

        {/* Core suspended octahedron */}
        <mesh ref={innerRef} scale={0.46}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#7C3AED"
            emissiveIntensity={1.6}
            roughness={0.15}
            metalness={0.4}
          />
        </mesh>

        {/* Orbital precision ring */}
        <mesh rotation={[Math.PI / 2, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#6366F1"
            emissiveIntensity={0.7}
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>
    </Float>
  );
};

interface ArchitecturalPrismProps {
  reducedMotion: boolean;
  dpr: [number, number];
}

export const ArchitecturalPrism: React.FC<ArchitecturalPrismProps> = ({ reducedMotion, dpr }) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.6, 5.2], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting intensity={1.0} />
      <ArchitecturalSculpture reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default ArchitecturalPrism;

