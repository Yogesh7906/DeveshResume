"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Line } from "@react-three/drei";
import * as THREE from "three";

interface EquilibriumProps {
  reducedMotion: boolean;
}

function EquilibriumHalo({ reducedMotion }: EquilibriumProps) {
  const rootRef = useRef<THREE.Group>(null);
  const cobaltArcRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const barsRef = useRef<Array<THREE.Mesh | null>>([]);

  const pillarSpecs = useMemo(
    () => [
      { x: 1.88, y: -1.35, z: -0.55, baseHeight: 0.42, phase: 0.0 },
      { x: 2.08, y: -1.35, z: -0.45, baseHeight: 0.68, phase: 0.8 },
      { x: 2.28, y: -1.35, z: -0.35, baseHeight: 0.96, phase: 1.6 },
      { x: 2.48, y: -1.35, z: -0.25, baseHeight: 1.28, phase: 2.4 },
    ],
    []
  );

  const trajectoryPoints = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.35, -1.25, -0.35),
      new THREE.Vector3(-1.85, -0.45, -0.15),
      new THREE.Vector3(-1.35, 0.45, 0.2),
      new THREE.Vector3(1.45, 1.05, 0.15),
      new THREE.Vector3(2.35, 1.45, -0.25),
    ]);
    return curve.getPoints(56);
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const elapsed = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointerX * 0.24 + Math.sin(elapsed * 0.25) * 0.08,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointerY * 0.18 + 0.06,
        0.045
      );
    }

    if (cobaltArcRef.current) {
      cobaltArcRef.current.rotation.z += delta * 0.22;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.09;
    }

    barsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = pillarSpecs[idx];
      const wave = 1 + Math.sin(elapsed * 1.1 + spec.phase) * 0.1;
      mesh.scale.y = wave;
    });
  });

  const haloContent = (
    <group ref={rootRef} position={[0, 0, -0.4]}>
      {/* Outer champagne wireframe halo framing the portrait */}
      <mesh rotation={[0.18, 0.28, 0]}>
        <icosahedronGeometry args={[2.15, 0]} />
        <meshStandardMaterial
          color="#b8b2a6"
          wireframe
          transparent
          opacity={0.18}
          roughness={0.35}
          metalness={0.85}
        />
      </mesh>

      {/* Primary brushed champagne precision orbital ring */}
      <mesh ref={outerRingRef} rotation={[-0.48, 0.28, 0.18]}>
        <torusGeometry args={[2.52, 0.015, 18, 140]} />
        <meshStandardMaterial color="#b8b2a6" metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Secondary slate structural ring */}
      <mesh rotation={[0.68, -0.42, 0.12]}>
        <torusGeometry args={[2.22, 0.014, 18, 140]} />
        <meshStandardMaterial color="#3c3b37" metalness={0.82} roughness={0.32} />
      </mesh>

      {/* Selective electric blue kinetic orbital arc */}
      <mesh ref={cobaltArcRef} rotation={[0.38, 0.45, 0.35]}>
        <torusGeometry args={[2.06, 0.016, 16, 128, Math.PI * 1.32]} />
        <meshStandardMaterial
          color="#1f5eff"
          emissive="#1f5eff"
          emissiveIntensity={1.1}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      {/* Stepped analytical prism accents along outer flank */}
      {pillarSpecs.map((spec, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            barsRef.current[idx] = el;
          }}
          position={[spec.x, spec.y + spec.baseHeight * 0.5, spec.z]}
        >
          <boxGeometry args={[0.1, spec.baseHeight, 0.1]} />
          <meshStandardMaterial
            color={idx === 3 ? "#1f5eff" : idx % 2 === 0 ? "#b8b2a6" : "#3a3936"}
            emissive={idx === 3 ? "#1f5eff" : "#000000"}
            emissiveIntensity={idx === 3 ? 0.55 : 0}
            metalness={0.88}
            roughness={0.24}
          />
        </mesh>
      ))}

      {/* Ascending trajectory spline */}
      <Line
        points={trajectoryPoints}
        color="#1f5eff"
        lineWidth={1.35}
        transparent
        opacity={0.72}
      />

      {/* Calibrated orbital nodes */}
      {[
        [-2.35, -1.25, -0.35],
        [2.35, 1.45, -0.25],
        [-2.05, 1.25, 0.15],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.048, 18, 18]} />
          <meshStandardMaterial
            color={i === 1 ? "#1f5eff" : "#f5f3ee"}
            emissive={i === 1 ? "#1f5eff" : "#000000"}
            emissiveIntensity={i === 1 ? 1.25 : 0}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );

  if (reducedMotion) {
    return haloContent;
  }

  return (
    <Float speed={1.25} rotationIntensity={0.14} floatIntensity={0.24}>
      {haloContent}
    </Float>
  );
}

export default function HeroCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.05, 6.8], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 4]} intensity={1.85} color="#f5f3ee" />
      <directionalLight position={[-4, -2, -3]} intensity={0.85} color="#1f5eff" />
      <pointLight position={[2.4, 1.8, 3.2]} intensity={1.1} color="#b8b2a6" />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#f5f3ee"
          position={[0, 4, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#b8b2a6"
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#1f5eff"
          position={[4, -1.5, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={3.5}
        />
      </Environment>

      <EquilibriumHalo reducedMotion={reducedMotion} />
    </Canvas>
  );
}
