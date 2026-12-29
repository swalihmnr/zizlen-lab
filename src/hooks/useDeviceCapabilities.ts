import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  supportsWebGL: boolean;
  dpr: [number, number];
  particleCount: number;
}

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    supportsWebGL: true,
    dpr: [1, 2],
    particleCount: 160,
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const supportsWebGL = checkWebGL();

      setCapabilities({
        isMobile,
        isTablet,
        isDesktop: width >= 1024,
        supportsWebGL,
        dpr: isMobile ? [1, 1.25] : isTablet ? [1, 1.5] : [1, 2],
        particleCount: isMobile ? 55 : isTablet ? 95 : 170,
      });
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return capabilities;
}

