import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { StudioLighting } from './StudioLighting';

function createScreenTexture(label: string, accent: string, sublabel: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep navy background
    const bg = ctx.createLinearGradient(0, 0, 1024, 640);
    bg.addColorStop(0, '#0B1024');
    bg.addColorStop(1, '#151B38');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle radial glow
    const glow = ctx.createRadialGradient(780, 140, 20, 780, 140, 420);
    glow.addColorStop(0, 'rgba(139, 92, 246, 0.38)');
    glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 640);

    // Top chrome bar
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(0, 0, 1024, 48);
    ['#64748B', '#64748B', accent].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(30 + i * 20, 24, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    // Sidebar
    ctx.fillStyle = 'rgba(8, 11, 24, 0.55)';
    ctx.fillRect(0, 48, 210, 592);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === 0 ? 'rgba(139, 92, 246, 0.35)' : 'rgba(255,255,255,0.07)';
      ctx.fillRect(24, 88 + i * 48, 152, 26);
    }

    // Main title
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(label, 248, 116);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '19px sans-serif';
    ctx.fillText(sublabel, 248, 148);

    // KPI cards
    for (let i = 0; i < 3; i++) {
      const x = 248 + i * 244;
      ctx.fillStyle = 'rgba(255,255,255,0.045)';
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1.5;
      ctx.fillRect(x, 184, 224, 112);
      ctx.strokeRect(x, 184, 224, 112);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '15px sans-serif';
      ctx.fillText(['Active', 'Growth', 'Health'][i], x + 20, 220);
      ctx.fillStyle = i === 1 ? '#A78BFA' : '#F8FAFC';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(['98.4%', '+24%', 'Optimal'][i], x + 20, 268);
    }

    // Main chart panel
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(248, 324, 712, 272);
    ctx.strokeRect(248, 324, 712, 272);

    // Bar chart
    const bars = [120, 165, 140, 190, 175, 220, 195, 240, 205, 250];
    bars.forEach((h, idx) => {
      const bx = 286 + idx * 65;
      const by = 564 - h;
      const barGrad = ctx.createLinearGradient(0, by, 0, 564);
      barGrad.addColorStop(0, '#A78BFA');
      barGrad.addColorStop(1, 'rgba(139, 92, 246, 0.25)');
      ctx.fillStyle = barGrad;
      ctx.fillRect(bx, by, 38, h);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const LaptopAndPhoneModel: React.FC<{
  title: string;
  subtitle: string;
  reducedMotion: boolean;
}> = ({ title, subtitle, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const screenTexture = useMemo(
    () => createScreenTexture(title, '#A78BFA', subtitle),
    [title, subtitle]
  );

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.24 - 0.16;
    groupRef.current.rotation.x = Math.cos(t * 0.35) * 0.05 + 0.12;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.08} floatIntensity={0.35}>
      <group ref={groupRef} scale={0.92} position={[0, -0.15, 0]}>
        {/* Laptop base */}
        <RoundedBox args={[4.2, 0.12, 2.7]} radius={0.06} smoothness={4} position={[0, -0.95, 0.35]}>
          <meshStandardMaterial color="#181f3a" metalness={0.85} roughness={0.28} />
        </RoundedBox>
        {/* Subtle keyboard deck */}
        <mesh position={[0, -0.885, 0.25]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.55, 1.55]} />
          <meshStandardMaterial color="#0b1024" roughness={0.55} metalness={0.4} />
        </mesh>

        {/* Laptop lid */}
        <group position={[0, -0.9, -0.98]} rotation={[-0.22, 0, 0]}>
          <RoundedBox args={[4.2, 2.65, 0.09]} radius={0.06} smoothness={4} position={[0, 1.32, 0]}>
            <meshStandardMaterial color="#181f3a" metalness={0.85} roughness={0.25} />
          </RoundedBox>
          {/* Screen */}
          <mesh position={[0, 1.32, 0.052]}>
            <planeGeometry args={[3.9, 2.4]} />
            <meshBasicMaterial map={screenTexture} toneMapped={false} />
          </mesh>
        </group>

        {/* Companion floating glass smartphone */}
        <group position={[2.42, -0.05, 1.05]} rotation={[-0.08, -0.42, 0.04]}>
          <RoundedBox args={[0.92, 1.88, 0.09]} radius={0.12} smoothness={4}>
            <meshPhysicalMaterial
              color="#1e2547"
              metalness={0.8}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[0.8, 1.72]} />
            <meshBasicMaterial map={screenTexture} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </Float>
  );
};

interface FloatingDeviceShowcaseProps {
  title: string;
  subtitle: string;
  reducedMotion: boolean;
  dpr: [number, number];
}

export const FloatingDeviceShowcase: React.FC<FloatingDeviceShowcaseProps> = ({
  title,
  subtitle,
  reducedMotion,
  dpr,
}) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.3, 6.2], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting intensity={0.9} />
      <LaptopAndPhoneModel title={title} subtitle={subtitle} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default FloatingDeviceShowcase;

