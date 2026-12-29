import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

interface StudioLightingProps {
  intensity?: number;
}

export const StudioLighting: React.FC<StudioLightingProps> = ({ intensity = 1 }) => {
  return (
    <>
      <ambientLight intensity={0.28 * intensity} color="#1e1b4b" />
      <directionalLight
        position={[6, 8, 5]}
        intensity={1.5 * intensity}
        color="#e0e7ff"
      />
      <pointLight
        position={[-5, 3, 4]}
        intensity={22 * intensity}
        distance={18}
        decay={2}
        color="#8B5CF6"
      />
      <pointLight
        position={[5, -3, 2]}
        intensity={14 * intensity}
        distance={16}
        decay={2}
        color="#A78BFA"
      />
      <pointLight
        position={[0, 4, -6]}
        intensity={18 * intensity}
        distance={20}
        decay={2}
        color="#60A5FA"
      />

      {/* Procedural studio HDRI via Lightformers (zero external network fetches) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.4}
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={12}
          color="#c4b5fd"
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          position={[-8, 3, 4]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[8, 4, 1]}
          color="#8B5CF6"
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          position={[8, -1, 3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[6, 6, 1]}
          color="#93C5FD"
        />
        <Lightformer
          form="circle"
          intensity={2.0}
          position={[0, -5, -4]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={10}
          color="#312e81"
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          position={[2, 4, 8]}
          rotation={[0, 0, 0]}
          scale={[4, 1.2, 1]}
          color="#f8fafc"
        />
      </Environment>
    </>
  );
};

