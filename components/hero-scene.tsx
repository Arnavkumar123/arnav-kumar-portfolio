"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Orb() {
  const meshRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      Math.sin(state.clock.elapsedTime * 0.35) * 0.25,
      delta * 2,
    );
    meshRef.current.rotation.y += delta * 0.18;
  });

  return (
    <Float speed={1.3} rotationIntensity={1.1} floatIntensity={1.4}>
      <mesh ref={meshRef} scale={1.18}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial
          color="#dff6ff"
          roughness={0.14}
          metalness={0.35}
          transparent
          opacity={0.96}
          distort={0.32}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  return (
    <div className="relative h-[24rem] overflow-hidden rounded-[2.2rem] border border-white/80 bg-white/80 shadow-[0_30px_100px_rgba(15,23,42,0.12)] backdrop-blur-2xl sm:h-[28rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(14,165,233,0.18),transparent_28%),radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.9),rgba(248,250,252,0.65))]" />
      <div className="absolute inset-0 bg-grid opacity-[0.12]" />
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 3.8], fov: 40 }} dpr={[1, 1.5]}>
          <ambientLight intensity={1.8} />
          <directionalLight position={[3, 2, 5]} intensity={2.8} />
          <directionalLight position={[-4, -2, -2]} intensity={0.8} color="#8b5cf6" />
          <pointLight position={[2, 2, 2]} intensity={1.2} color="#38bdf8" />
          <Orb />
        </Canvas>
      </Suspense>
      <div className="absolute left-4 top-4 flex items-center gap-4 rounded-[1.9rem] border border-sky-200 bg-white/92 px-5 py-4 shadow-[0_12px_30px_rgba(14,165,233,0.12)] backdrop-blur-xl sm:left-6 sm:top-6 sm:gap-5 sm:px-6 sm:py-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-xl font-semibold text-sky-700 shadow-[0_10px_24px_rgba(14,165,233,0.08)] sm:h-[4.5rem] sm:w-[4.5rem]">
          A
        </div>
        <div className="pr-2">
          <p className="text-[0.9rem] uppercase tracking-[0.5em] text-slate-500 sm:text-[1rem]">
            Ananya Mohanty
          </p>
          <p className="mt-2 text-2xl font-semibold leading-none text-slate-700 sm:text-[2rem]">
            Aspiring Software Developer
          </p>
        </div>
      </div>
    </div>
  );
}
