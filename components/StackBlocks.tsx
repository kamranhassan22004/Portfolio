"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Environment } from "@react-three/drei";
import * as THREE from "three";

const NODES = [
  { label: "M", name: "MongoDB", color: "#5FD9A4", pos: [-1.8, 1.2, 0.45] },
  { label: "E", name: "Express", color: "#F2B84B", pos: [-1.0, -1.3, 0.55] },
  { label: "R", name: "React", color: "#6C8CFF", pos: [1.0, 1.35, 0.55] },
  { label: "N", name: "Node.js", color: "#5FD9A4", pos: [2.7, -1.05, -0.35] },
] as const;

function CoreShape() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.22;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.15, 1]} />
      <meshStandardMaterial
        color="#161B27"
        emissive="#6C8CFF"
        emissiveIntensity={0.25}
        wireframe
        roughness={0.4}
      />
    </mesh>
  );
}

function StackNode({
  label,
  name,
  color,
  pos,
}: {
  label: string;
  name: string;
  color: string;
  pos: readonly [number, number, number];
}) {
  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={1.2}>
      <group position={pos as unknown as THREE.Vector3Tuple}>
        <mesh>
          <boxGeometry args={[0.62, 0.62, 0.62]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.35}
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>
        <Text
          position={[0, 0, 0.33]}
          fontSize={0.32}
          color="#0B0E14"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
        <Text
          position={[0, -0.55, 0]}
          fontSize={0.16}
          color="#8A93A6"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </group>
    </Float>
  );
}

function Rig() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.25;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
  });
  return (
    <group ref={group}>
      <CoreShape />
      {NODES.map((n) => (
        <StackNode key={n.label} {...n} />
      ))}
    </group>
  );
}

export default function StackBlocks() {
  return (
    <div className="h-[420px] w-full sm:h-[480px] lg:h-[560px]">
      <Canvas
        camera={{ position: [0, 0, 7.8], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={40} color="#6C8CFF" />
        <pointLight position={[-5, -3, -2]} intensity={25} color="#F2B84B" />
        <group scale={0.92}>
          <Rig />
        </group>
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
