import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { StudioLighting } from './StudioLighting';

export type MiniAccentVariant = 'lattice' | 'beacon' | 'gem';

const LatticeSculpture: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
      groupRef.current.rotation.x += delta * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.22;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.7} rotationIntensity={0.2} floatIntensity={0.35}>
      <group ref={groupRef} scale={0.95}>
        {[
          [-0.78, 0.28, 0],
          [0, -0.35, 0.35],
          [0.78, 0.22, -0.25],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} scale={i === 1 ? 0.56 : 0.42}>
            <octahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
              color={i === 1 ? '#A78BFA' : '#C4B5FD'}
              roughness={0.08}
              metalness={0.18}
              transmission={0.8}
              thickness={0.9}
              ior={1.48}
              clearcoat={1}
            />
          </mesh>
        ))}

        {/* Connecting thin orbital ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.3, 0]}>
          <torusGeometry args={[1.38, 0.025, 16, 72]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#8B5CF6"
            emissiveIntensity={0.9}
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>
    </Float>
  );
};

const BeaconSculpture: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.z += delta * 0.25;
      outerRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.14;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.38;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.08;
      coreRef.current.scale.setScalar(0.5 * pulse);
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.15} floatIntensity={0.3}>
      <group scale={1.0}>
        {/* Outer glass shell */}
        <mesh scale={0.95}>
          <sphereGeometry args={[1, 36, 36]} />
          <meshPhysicalMaterial
            color="#d8ccff"
            roughness={0.06}
            metalness={0.08}
            transmission={0.9}
            thickness={1.2}
            ior={1.45}
            clearcoat={1}
          />
        </mesh>

        {/* Glowing pulsing signal core */}
        <mesh ref={coreRef} scale={0.5}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#EDE9FE"
            emissive="#8B5CF6"
            emissiveIntensity={2.0}
            roughness={0.18}
          />
        </mesh>

        {/* Concentric signal rings */}
        <mesh ref={outerRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.38, 0.024, 16, 80]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#6366F1"
            emissiveIntensity={1.1}
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh ref={innerRef} rotation={[-Math.PI / 2.8, 0.7, 0]}>
          <torusGeometry args={[1.18, 0.016, 16, 72]} />
          <meshStandardMaterial
            color="#93C5FD"
            emissive="#60A5FA"
            emissiveIntensity={0.9}
            transparent
            opacity={0.65}
          />
        </mesh>
      </group>
    </Float>
  );
};

const GemSculpture: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const gemRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (gemRef.current) {
      gemRef.current.rotation.y += delta * 0.42;
      gemRef.current.rotation.z += delta * 0.14;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.25;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={0.25} floatIntensity={0.28}>
      <group scale={0.92}>
        <mesh ref={gemRef}>
          <dodecahedronGeometry args={[0.92, 0]} />
          <meshPhysicalMaterial
            color="#A78BFA"
            roughness={0.07}
            metalness={0.2}
            transmission={0.84}
            thickness={1.0}
            ior={1.52}
            iridescence={0.65}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={wireRef} scale={1.32}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#C4B5FD"
            wireframe
            transparent
            opacity={0.26}
          />
        </mesh>
      </group>
    </Float>
  );
};

interface MiniAccentSceneProps {
  variant: MiniAccentVariant;
  reducedMotion: boolean;
  dpr: [number, number];
}

export const MiniAccentScene: React.FC<MiniAccentSceneProps> = ({
  variant,
  reducedMotion,
  dpr,
}) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 4.1], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting intensity={0.95} />
      {variant === 'lattice' && <LatticeSculpture reducedMotion={reducedMotion} />}
      {variant === 'beacon' && <BeaconSculpture reducedMotion={reducedMotion} />}
      {variant === 'gem' && <GemSculpture reducedMotion={reducedMotion} />}
    </Canvas>
  );
};

export default MiniAccentScene;

