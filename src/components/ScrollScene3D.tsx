import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface PhotoFrameProps {
  url: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: [number, number];
}

function PhotoFrame({ url, position, rotation, scale = [2.4, 3.1] }: PhotoFrameProps) {
  const texture = useTexture(url);
  const groupRef = useRef<THREE.Group>(null);

  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={groupRef} position={position} rotation={rotation}>
        {/* Subtle gold architectural backing frame */}
        <mesh position={[0, 0, -0.03]}>
          <boxGeometry args={[scale[0] + 0.1, scale[1] + 0.1, 0.04]} />
          <meshStandardMaterial color="#C69C6D" metalness={0.65} roughness={0.32} />
        </mesh>
        {/* Real hotel photograph */}
        <mesh>
          <planeGeometry args={scale} />
          <meshStandardMaterial map={texture} roughness={0.4} metalness={0.05} />
        </mesh>
      </group>
    </Float>
  );
}

function ScrollCameraRig({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { camera } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const t = scrollProgress.current;
    // Smoothly glide camera through the 3D gallery corridor as user scrolls
    const camX = Math.sin(t * Math.PI * 1.5) * 1.8;
    const camY = 0.4 - t * 2.2;
    const camZ = 6.2 - t * 7.5;

    targetPos.set(camX, camY, camZ);
    camera.position.lerp(targetPos, Math.min(1, delta * 3.5));

    targetLook.set(camX * 0.3, camY - 0.1, camZ - 4.5);
    camera.lookAt(targetLook);
  });

  return null;
}

export function ScrollScene3D({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-85">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 8, 5]} intensity={1.1} color="#FFF8EE" />
        <pointLight position={[-4, 2, 2]} intensity={0.6} color="#C69C6D" />

        <Suspense fallback={null}>
          <ScrollCameraRig scrollProgress={scrollProgress} />

          {/* Curated 3D floating architectural frames along the scroll path */}
          <PhotoFrame
            url="/media/lounge/floral-lounge.jpg"
            position={[2.4, 0.3, 1.2]}
            rotation={[0, -0.35, 0.03]}
            scale={[2.2, 2.8]}
          />
          <PhotoFrame
            url="/media/rooms/deluxe-blue.jpg"
            position={[-2.5, -0.4, -1.6]}
            rotation={[0.04, 0.42, -0.02]}
            scale={[2.3, 2.9]}
          />
          <PhotoFrame
            url="/media/rooms/executive-emerald.jpg"
            position={[2.3, -1.2, -4.2]}
            rotation={[-0.03, -0.38, 0.02]}
            scale={[2.3, 2.9]}
          />
          <PhotoFrame
            url="/media/lounge/reception-wall.jpg"
            position={[-2.1, -1.8, -6.8]}
            rotation={[0.02, 0.3, 0]}
            scale={[2.2, 2.8]}
          />

          <Sparkles
            count={45}
            scale={[10, 8, 14]}
            size={1.6}
            speed={0.25}
            opacity={0.45}
            color="#C69C6D"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
