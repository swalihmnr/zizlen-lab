# Zizlen Lab — Asset Integration Guide

This directory is organized to accept your generated **Google Whisk** images, **Google Flow** videos, 3D models, and real product screenshots without refactoring any components.

## Directory Structure

```text
public/assets/
├── 3d/           # .glb / .gltf models (compressed with Draco/Meshopt)
├── images/       # Transparent .webp / .png renders & atmospheric backdrops
├── videos/       # Looping .mp4 / .webm motion sequences from Google Flow
├── products/     # Product dashboard & mobile screenshots
└── icons/        # Brand logo mark, favicon, and custom SVG icons
```

## Plugging In Real Assets

### Products (`src/data/products.ts`)
Replace the `image`, `screenshots`, `videoPlaceholder`, or `modelPlaceholder` paths with your files:
- `public/assets/products/business-management.webp`
- `public/assets/products/bizinvoice.webp`
- `public/assets/products/chicken-stall-management.webp`
- `public/assets/products/ai-applications.webp`
- `public/assets/products/learning-management.webp`

### Adding a Live Demo URL
Set `demoUrl: "https://your-real-url.com"` in `src/data/products.ts`. The **Live Demo** button appears automatically only when a real URL exists.

### 3D Models (`.glb` / `.gltf`)
Place optimized models in `public/assets/3d/` and load them using `@react-three/drei`'s `useGLTF('/assets/3d/your-model.glb')` inside `src/components/3d/`.

### Recommendations
- **Images**: WebP format, transparent backgrounds where floating over 3D scenes, max 1920px wide.
- **Videos**: H.264 MP4 (muted, seamless loop), < 5 MB for hero/product accents.
- **3D Models**: glTF/GLB with Draco compression, < 2 MB each, baked lighting where possible.

