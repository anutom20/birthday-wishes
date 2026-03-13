"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function SceneBackground() {
  const { scene } = useThree();
  useEffect(() => {
    scene.background = new THREE.Color(0x1a0a12);
  }, [scene]);
  return null;
}

const PINK_CAKE = "#FFB6C1";
const PINK_TOP = "#FFC0CB";
const CANDLE_BODY = "#E8D5B7";
const FLAME_COLOR = "#FFCC00";
const FLAME_EMISSIVE = "#FF6600";

function CakeLayers() {
  return (
    <group position={[0, 0, 0]}>
      {/* Base layer */}
      <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.15, 1.25, 0.35, 32]} />
        <meshStandardMaterial color={PINK_CAKE} roughness={0.7} metalness={0} />
      </mesh>
      {/* Middle layer */}
      <mesh castShadow receiveShadow position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.9, 1.0, 0.3, 32]} />
        <meshStandardMaterial color={PINK_TOP} roughness={0.7} metalness={0} />
      </mesh>
      {/* Top layer */}
      <mesh castShadow receiveShadow position={[0, 0.875, 0]}>
        <cylinderGeometry args={[0.65, 0.75, 0.28, 32]} />
        <meshStandardMaterial color={PINK_CAKE} roughness={0.7} metalness={0} />
      </mesh>
    </group>
  );
}

function Candle3D({ index, lit, onBlow }) {
  const flameRef = useRef(null);
  const positions = [
    [-0.4, 0, 0.35],
    [-0.2, 0, 0.4],
    [0, 0, 0.42],
    [0.2, 0, 0.4],
    [0.4, 0, 0.35],
  ];
  const [x, , z] = positions[index];

  useFrame((state) => {
    if (flameRef.current && lit) {
      flameRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.15;
      flameRef.current.position.y = 0.18 + Math.sin(state.clock.elapsedTime * 3) * 0.02;
    }
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    onBlow(index, e.nativeEvent ?? e);
  };

  return (
    <group position={[x, 1.02, z]}>
      {/* Candle stick */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.04, 0.045, 0.22, 16]} />
        <meshStandardMaterial color={CANDLE_BODY} roughness={0.8} metalness={0} />
      </mesh>
      {/* Flame */}
      {lit ? (
        <group position={[0, 0.18, 0]}>
          {/* Glow: point light at flame */}
          <pointLight color="#FFCC00" intensity={0.8} distance={0.5} />
          {/* Visible flame cone - larger and brighter, clickable */}
          <mesh
            ref={flameRef}
            position={[0, 0, 0]}
            onPointerDown={handlePointerDown}
            onPointerEnter={() => { document.body.style.cursor = "pointer"; }}
            onPointerLeave={() => { document.body.style.cursor = "default"; }}
          >
            <coneGeometry args={[0.1, 0.24, 20]} />
            <meshStandardMaterial
              color={FLAME_COLOR}
              emissive={FLAME_EMISSIVE}
              emissiveIntensity={1.2}
              roughness={0.3}
            />
          </mesh>
        </group>
      ) : (
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#888" roughness={1} />
        </mesh>
      )}
    </group>
  );
}

export default function CakeScene3D({ lit, onBlow }) {
  return (
    <>
      <SceneBackground />
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} castShadow />
      <pointLight position={[-2, 3, 4]} intensity={0.4} color="#FFB6C1" />
      <CakeLayers />
      {[0, 1, 2, 3, 4].map((i) => (
        <Candle3D key={i} index={i} lit={lit[i]} onBlow={onBlow} />
      ))}
    </>
  );
}
