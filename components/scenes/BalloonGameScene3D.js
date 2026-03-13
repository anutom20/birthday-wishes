"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const BALLOON_COLORS = ["#FFB6C1", "#FF69B4", "#FFD700", "#FFC0CB", "#FFE4E1"];
const RADIUS = 2.2;
const FLOAT_AMP = 0.12;
const FLOAT_SPEED = 0.6;

function Balloon3D({ id, color, baseX, baseY, onPop }) {
  const meshRef = useRef(null);
  const offset = id * 0.7;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.position.x = baseX + Math.sin(t * FLOAT_SPEED + offset) * FLOAT_AMP;
    meshRef.current.position.y = baseY + Math.sin(t * 0.5 + offset * 1.3) * FLOAT_AMP;
    meshRef.current.rotation.z = Math.sin(t * 0.4 + offset) * 0.15;
    meshRef.current.rotation.x = Math.sin(t * 0.35 + offset * 0.9) * 0.05;
  });

  const handleClick = (e) => {
    e.stopPropagation();
    onPop(id, e.nativeEvent);
  };

  return (
    <mesh
      ref={meshRef}
      position={[baseX, baseY, 0]}
      onPointerDown={handleClick}
      onPointerEnter={() => { document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { document.body.style.cursor = "default"; }}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[0.35, 32, 32]} />
      <meshStandardMaterial
        color={new THREE.Color(color)}
        roughness={0.3}
        metalness={0.05}
        emissive={new THREE.Color(color)}
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

// Scattered positions with clear spacing so no two balloons are too close
const SCATTERED_POSITIONS = [
  { x: -2.6, y: 1.9 },
  { x: 0, y: 2.1 },
  { x: 2.6, y: 1.9 },
  { x: -2.8, y: 0.2 },
  { x: 2.8, y: 0.2 },
  { x: -2.4, y: -1.7 },
  { x: 0, y: -2.0 },
  { x: 2.4, y: -1.7 },
];

function getPositionForId(id) {
  return SCATTERED_POSITIONS[id % SCATTERED_POSITIONS.length];
}

function WhiteBackground() {
  const { scene } = useThree();
  useEffect(() => {
    scene.background = new THREE.Color(0x1a0a12);
  }, [scene]);
  return null;
}

export default function BalloonGameScene3D({ balloonIds, onPop }) {
  return (
    <>
      <WhiteBackground />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} castShadow />
      <pointLight position={[-2, 2, 3]} intensity={0.5} color="#FFB6C1" />
      {balloonIds.map((id) => {
        const pos = getPositionForId(id);
        return (
          <Balloon3D
            key={id}
            id={id}
            color={BALLOON_COLORS[id % BALLOON_COLORS.length]}
            baseX={pos.x}
            baseY={pos.y}
            onPop={onPop}
          />
        );
      })}
    </>
  );
}
