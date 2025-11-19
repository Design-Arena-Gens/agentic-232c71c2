"use client";

import {
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  PerspectiveCamera,
  Stars,
  CubeCamera,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function MirrorCube() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t / 3) * 0.4;
    meshRef.current.rotation.y = t * 0.5;
    meshRef.current.position.y = Math.sin(t * 1.5) * 0.2;
  });

  return (
    <CubeCamera
      resolution={512}
      frames={Infinity}
      near={0.1}
      far={20}
      position={[0, 0, 0]}
    >
      {(texture) => (
        <mesh ref={meshRef} scale={1.9}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            envMap={texture}
            envMapIntensity={1.6}
            metalness={1}
            roughness={0}
            color="#f5f7ff"
          />
        </mesh>
      )}
    </CubeCamera>
  );
}

function FloatingLight({
  color,
  position,
  radius,
  speed = 1,
}: {
  color: string;
  position: [number, number, number];
  radius: number;
  speed?: number;
}) {
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    const t = clock.getElapsedTime() * speed;
    lightRef.current.position.x = position[0] + Math.sin(t) * radius;
    lightRef.current.position.z = position[2] + Math.cos(t * 1.4) * radius;
    lightRef.current.position.y = position[1] + Math.sin(t * 1.8) * (radius / 2);
  });

  return (
    <pointLight
      ref={lightRef}
      color={color}
      intensity={35}
      distance={6}
      decay={2}
      castShadow
    />
  );
}

function Floor() {
  const gradientTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(
      256,
      256,
      50,
      256,
      256,
      256,
    );
    gradient.addColorStop(0, "rgba(12,20,35,0.45)");
    gradient.addColorStop(0.6, "rgba(12,20,35,0.2)");
    gradient.addColorStop(1, "rgba(12,20,35,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }, []);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]}>
      <circleGeometry args={[6, 64]} />
      <meshStandardMaterial
        map={gradientTexture ?? undefined}
        metalness={0.1}
        roughness={0.7}
        transparent
        opacity={1}
        color="#142132"
      />
    </mesh>
  );
}

function BackDrop() {
  return (
    <Float rotationIntensity={0.3} floatIntensity={0.3}>
      <mesh position={[0, 0.3, -4]} rotation={[0, 0, 0]}>
        <planeGeometry args={[10, 6, 128, 128]} />
        <meshBasicMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0, 0.3, -3.9]}>
        <torusGeometry args={[3.5, 0.06, 16, 64]} />
        <meshBasicMaterial color="#1e293b" />
      </mesh>
      <mesh position={[0, 0.3, -3.8]}>
        <torusGeometry args={[2.7, 0.05, 16, 64]} />
        <meshBasicMaterial color="#2563eb" />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 8, 22]} />
      <hemisphereLight intensity={0.5} groundColor="#0f172a" />
      <ambientLight intensity={0.35} />

      <FloatingLight color="#38bdf8" position={[2.5, 0.5, 2]} radius={1.5} />
      <FloatingLight
        color="#f97316"
        position={[-2.5, 1.2, -1.5]}
        radius={2.1}
        speed={0.75}
      />
      <FloatingLight color="#a855f7" position={[0, 2.2, 3]} radius={1.8} />

      <BackDrop />
      <MirrorCube />
      <Floor />

      <Stars
        radius={40}
        depth={20}
        count={4000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      <Environment resolution={512}>
        <Lightformer
          intensity={5}
          position={[0, 5, -2]}
          scale={[8, 6, 1]}
          color="#93c5fd"
        />
        <Lightformer
          intensity={1.5}
          position={[-4, 0, 2]}
          scale={[2, 4, 1]}
          color="#f97316"
        />
        <Lightformer
          intensity={2}
          position={[4, 2, 4]}
          scale={[3, 5, 1]}
          color="#a855f7"
        />
      </Environment>

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        autoRotate
        autoRotateSpeed={0.7}
      />
    </>
  );
}

export default function MirrorCubeExperience() {
  return (
    <div className="relative h-[680px] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-black/30 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]">
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center text-slate-300">
            Loading 3D scene…
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          gl={{ antialias: true }}
          camera={{ position: [4, 2.5, 5], fov: 45 }}
        >
          <PerspectiveCamera makeDefault position={[4, 2.5, 5]} fov={45} />
          <Scene />
        </Canvas>
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
    </div>
  );
}
