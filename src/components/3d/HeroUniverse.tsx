import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { StudioLighting } from './StudioLighting';

interface SceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
  particleCount: number;
}

const OrbitingSatellites: React.FC<{ reducedMotion: boolean; isMobile: boolean }> = ({
  reducedMotion,
  isMobile,
}) => {
  const orbitGroupRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const miniTorusRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y += delta * 0.14;
      orbitGroupRef.current.rotation.z = Math.sin(t * 0.25) * 0.08;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.35;
      cubeRef.current.rotation.y += delta * 0.25;
    }
    if (octaRef.current) {
      octaRef.current.rotation.x -= delta * 0.28;
      octaRef.current.rotation.z += delta * 0.32;
    }
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.4;
    }
    if (miniTorusRef.current) {
      miniTorusRef.current.rotation.x += delta * 0.22;
      miniTorusRef.current.rotation.y -= delta * 0.18;
    }
  });

  return (
    <group ref={orbitGroupRef}>
      {/* Floating translucent cube */}
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={cubeRef} position={[-3.1, 1.15, 0.7]} scale={isMobile ? 0.34 : 0.44}>
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color="#c4b5fd"
            roughness={0.08}
            metalness={0.1}
            transmission={0.82}
            thickness={1.2}
            ior={1.45}
            transparent
            opacity={0.95}
          />
        </mesh>
      </Float>

      {/* Floating glass octahedron */}
      <Float speed={1.9} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh ref={octaRef} position={[3.05, -0.75, 0.9]} scale={isMobile ? 0.36 : 0.48}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#8B5CF6"
            roughness={0.1}
            metalness={0.25}
            transmission={0.68}
            thickness={1.0}
            ior={1.52}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>
      </Float>

      {/* Smaller glowing orbital node */}
      <Float speed={2.2} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh ref={icoRef} position={[2.2, 1.9, -1.2]} scale={isMobile ? 0.2 : 0.26}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#8B5CF6"
            emissiveIntensity={1.4}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
      </Float>

      {/* Secondary floating miniature torus */}
      {!isMobile && (
        <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.65}>
          <mesh ref={miniTorusRef} position={[-2.35, -1.65, -0.8]} scale={0.52}>
            <torusGeometry args={[0.7, 0.16, 20, 48]} />
            <meshPhysicalMaterial
              color="#93C5FD"
              roughness={0.12}
              metalness={0.18}
              transmission={0.75}
              thickness={0.6}
              ior={1.42}
            />
          </mesh>
        </Float>
      )}

      {/* Subtle orbiting micro spheres */}
      {[
        [1.9, 0.35, 2.1, 0.08],
        [-1.8, 1.75, -1.4, 0.07],
        [-1.2, -1.3, 2.0, 0.06],
        [2.7, 0.7, -1.5, 0.05],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 16, 16]} />
          <meshStandardMaterial
            color="#E0E7FF"
            emissive={i % 2 === 0 ? '#A78BFA' : '#60A5FA'}
            emissiveIntensity={1.8}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
};

const HeroSceneContent: React.FC<SceneProps> = ({
  scrollProgressRef,
  reducedMotion,
  isMobile,
  particleCount,
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { camera, pointer } = useThree();

  const targetVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollP = scrollProgressRef.current;

    if (rootGroupRef.current) {
      // Smoothly move & scale the universe as the user scrolls past the hero
      const targetX = isMobile ? 0 : 1.55 - scrollP * 1.1;
      const targetY = isMobile ? 0.45 + scrollP * 1.4 : 0.05 + scrollP * 1.2;
      const targetZ = -scrollP * 3.4;
      const targetScale = isMobile ? 0.78 - scrollP * 0.2 : 1.0 - scrollP * 0.22;

      rootGroupRef.current.position.lerp(targetVec.set(targetX, targetY, targetZ), 0.07);
      rootGroupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.07
      );

      if (!reducedMotion) {
        const rotTargetY = pointer.x * 0.28 + scrollP * Math.PI * 0.8;
        const rotTargetX = -pointer.y * 0.18 + scrollP * 0.35;
        rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          rootGroupRef.current.rotation.y,
          rotTargetY,
          0.05
        );
        rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          rootGroupRef.current.rotation.x,
          rotTargetX,
          0.05
        );
      }
    }

    if (!reducedMotion) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z += delta * 0.12;
        outerRingRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.1;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.z -= delta * 0.18;
        innerRingRef.current.rotation.y = t * 0.15;
      }
      if (coreRef.current) {
        coreRef.current.rotation.y += delta * 0.25;
        coreRef.current.rotation.x += delta * 0.14;
      }

      // Gentle camera parallax
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.45, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.28, 0.04);
      camera.lookAt(0, 0, 0);
    }
  });

  // Dispose safety on unmount handled by R3F; explicitly release any extra refs if needed
  useEffect(() => {
    return () => {
      targetVec.set(0, 0, 0);
    };
  }, [targetVec]);

  return (
    <>
      <color attach="background" args={['#080B18']} />
      <fog attach="fog" args={['#080B18', 9, 24]} />

      <StudioLighting intensity={1.05} />

      <group ref={rootGroupRef} position={[isMobile ? 0 : 1.55, isMobile ? 0.45 : 0.05, 0]}>
        {/* Main Translucent Glass Sphere */}
        <mesh scale={1.55}>
          <sphereGeometry args={[1, isMobile ? 40 : 64, isMobile ? 40 : 64]} />
          <meshPhysicalMaterial
            color="#d8ccff"
            roughness={0.05}
            metalness={0.04}
            transmission={0.92}
            thickness={1.8}
            ior={1.48}
            iridescence={0.6}
            iridescenceIOR={1.3}
            clearcoat={1}
            clearcoatRoughness={0.04}
            attenuationColor="#6D28D9"
            attenuationDistance={3.2}
          />
        </mesh>

        {/* Inner Geometric Core */}
        <mesh ref={coreRef} scale={0.72}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#5B21B6"
            emissiveIntensity={0.9}
            wireframe
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Inner soft glowing heart */}
        <mesh scale={0.44}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#EDE9FE"
            emissive="#8B5CF6"
            emissiveIntensity={2.2}
            roughness={0.2}
          />
        </mesh>

        {/* Outer Orbital Glass Ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[2.35, 0.032, 20, 120]} />
          <meshPhysicalMaterial
            color="#A78BFA"
            roughness={0.12}
            metalness={0.65}
            clearcoat={1}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Inner Tilted Ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI / 3.2, 0.6, 0]}>
          <torusGeometry args={[1.92, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#C4B5FD"
            emissive="#6366F1"
            emissiveIntensity={0.85}
            transparent
            opacity={0.6}
          />
        </mesh>

        <OrbitingSatellites reducedMotion={reducedMotion} isMobile={isMobile} />
      </group>

      {/* Subtle Ambient Universe Particles */}
      <Sparkles
        count={particleCount}
        scale={[14, 9, 10]}
        size={1.6}
        speed={reducedMotion ? 0 : 0.28}
        opacity={0.55}
        color="#C4B5FD"
      />
    </>
  );
};

interface HeroUniverseProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
  dpr: [number, number];
  particleCount: number;
}

export const HeroUniverse: React.FC<HeroUniverseProps> = ({
  scrollProgressRef,
  reducedMotion,
  isMobile,
  dpr,
  particleCount,
}) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 7.6], fov: 42 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <HeroSceneContent
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
        particleCount={particleCount}
      />
    </Canvas>
  );
};

export default HeroUniverse;

