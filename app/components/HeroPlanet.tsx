"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type CellKind = "grass" | "forest" | "water" | "city" | "solar";
type TerrainCell = { x: number; z: number; height: number; kind: CellKind };

const TILE = 0.42;
const BLOCK_H = 0.26;

const palette: Record<CellKind, string> = {
  grass: "#77b94f",
  forest: "#3b8c3f",
  water: "#47c8d8",
  city: "#89bf68",
  solar: "#7fbd50"
};

const sidePalette: Record<CellKind, string> = {
  grass: "#3e8f45",
  forest: "#245f36",
  water: "#2190a6",
  city: "#4f9b51",
  solar: "#4e9a45"
};

function makeTerrain() {
  const cells: TerrainCell[] = [];

  for (let z = -4; z <= 4; z += 1) {
    for (let x = -5; x <= 5; x += 1) {
      const oval = (x * x) / 26 + (z * z) / 14.5;
      const cornerTrim = (x < -4 && z < -2) || (x > 4 && z > 2);

      if (oval > 1.06 || cornerTrim) continue;

      const river = Math.abs(x + z * 0.7 - 0.1) < 0.48;
      const city = z <= -2 && x >= -2 && x <= 1;
      const solar = z >= 0 && x <= -2;
      const forest = z >= 1 || x >= 2;
      const height = 2 + ((x * 7 + z * 5 + 30) % 3) + (Math.abs(x) < 2 && Math.abs(z) < 2 ? 1 : 0);

      cells.push({
        x,
        z,
        height: river ? Math.max(2, height - 1) : height,
        kind: river ? "water" : city ? "city" : solar ? "solar" : forest ? "forest" : "grass"
      });
    }
  }

  return cells;
}

const terrainCells = makeTerrain();
const heightMap = new Map(terrainCells.map((cell) => [`${cell.x}:${cell.z}`, cell.height]));

function surfacePoint(x: number, z: number): [number, number, number] {
  const h = heightMap.get(`${x}:${z}`) ?? 2;
  return [x * TILE, h * BLOCK_H - BLOCK_H / 2, z * TILE];
}

function VoxelBlock({ cell, level }: { cell: TerrainCell; level: number }) {
  const isTop = level === cell.height - 1;
  const color = isTop ? palette[cell.kind] : level === cell.height - 2 ? sidePalette[cell.kind] : "#315c3d";

  return (
    <mesh position={[cell.x * TILE, level * BLOCK_H, cell.z * TILE]} castShadow receiveShadow>
      <boxGeometry args={[TILE * 0.98, BLOCK_H * 0.98, TILE * 0.98]} />
      <meshStandardMaterial color={color} roughness={0.86} metalness={0.02} />
    </mesh>
  );
}

function Building({ x, z, height }: { x: number; z: number; height: number }) {
  const [px, py, pz] = surfacePoint(x, z);

  return (
    <group position={[px, py + 0.02, pz]}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.26, height, 0.26]} />
        <meshStandardMaterial color="#e9f5f1" roughness={0.48} />
      </mesh>
      <mesh position={[0.14, height / 2, 0.01]} castShadow>
        <boxGeometry args={[0.026, height * 0.82, 0.28]} />
        <meshStandardMaterial color="#71d2dd" roughness={0.56} />
      </mesh>
      <mesh position={[0, height + 0.055, 0]} castShadow>
        <boxGeometry args={[0.34, 0.08, 0.34]} />
        <meshStandardMaterial color="#ffffff" roughness={0.58} />
      </mesh>
    </group>
  );
}

function Tree({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  const [px, py, pz] = surfacePoint(x, z);

  return (
    <group position={[px, py + 0.01, pz]} scale={scale}>
      <mesh position={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[0.08, 0.28, 0.08]} />
        <meshStandardMaterial color="#7a5531" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[0.34, 0.34, 0.34]} />
        <meshStandardMaterial color="#2f9140" roughness={0.88} />
      </mesh>
      <mesh position={[0.16, 0.48, -0.08]} castShadow>
        <boxGeometry args={[0.24, 0.24, 0.24]} />
        <meshStandardMaterial color="#44aa4d" roughness={0.88} />
      </mesh>
    </group>
  );
}

function Turbine({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  const rotor = useRef<THREE.Group>(null);
  const [px, py, pz] = surfacePoint(x, z);

  useFrame((_, delta) => {
    if (rotor.current) rotor.current.rotation.z += delta * 2.8;
  });

  return (
    <group position={[px, py + 0.02, pz]} scale={scale}>
      <mesh position={[0, 0.46, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.026, 0.92, 8]} />
        <meshStandardMaterial color="#f7fffb" roughness={0.45} />
      </mesh>
      <group ref={rotor} position={[0, 0.94, 0.03]}>
        {[0, 1, 2].map((idx) => (
          <mesh key={idx} rotation={[0, 0, (Math.PI * 2 * idx) / 3]} position={[0.18, 0, 0]} castShadow>
            <boxGeometry args={[0.34, 0.028, 0.014]} />
            <meshStandardMaterial color="#ffffff" roughness={0.48} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function SolarPanel({ x, z }: { x: number; z: number }) {
  const [px, py, pz] = surfacePoint(x, z);

  return (
    <group position={[px, py + 0.07, pz]} rotation={[0, -0.42, 0]}>
      <mesh rotation={[-0.22, 0, 0]} castShadow>
        <boxGeometry args={[0.4, 0.036, 0.22]} />
        <meshStandardMaterial color="#266a84" roughness={0.52} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.09, 0]}>
        <boxGeometry args={[0.04, 0.18, 0.04]} />
        <meshStandardMaterial color="#e9f5f0" roughness={0.65} />
      </mesh>
    </group>
  );
}

function CloudCluster({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      {[
        [0, 0, 0],
        [0.24, 0.06, 0],
        [-0.24, 0.04, 0.02],
        [0.02, 0.1, -0.22]
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow>
          <boxGeometry args={[0.25, 0.18, 0.25]} />
          <meshStandardMaterial color="#eef4f2" roughness={0.82} transparent opacity={0.72} />
        </mesh>
      ))}
    </group>
  );
}

function EcoPlanetModel() {
  const root = useRef<THREE.Group>(null);
  const blocks = useMemo(
    () =>
      terrainCells.flatMap((cell) =>
        Array.from({ length: cell.height }, (_, level) => ({
          key: `${cell.x}:${cell.z}:${level}`,
          cell,
          level
        }))
      ),
    []
  );

  useFrame(({ clock }) => {
    if (!root.current) return;
    root.current.rotation.y = -0.56 + Math.sin(clock.elapsedTime * 0.28) * 0.055;
    root.current.rotation.x = 0.18 + Math.sin(clock.elapsedTime * 0.22) * 0.012;
  });

  return (
    <Float speed={1.05} rotationIntensity={0.08} floatIntensity={0.2}>
      <group ref={root} position={[0, -0.48, 0]} rotation={[0.18, -0.56, 0]} scale={1.28}>
        {blocks.map((block) => (
          <VoxelBlock key={block.key} cell={block.cell} level={block.level} />
        ))}

        <Building x={-2} z={-2} height={0.72} />
        <Building x={-1} z={-3} height={1.06} />
        <Building x={0} z={-2} height={0.88} />
        <Building x={1} z={-2} height={0.64} />
        <Tree x={3} z={1} />
        <Tree x={3} z={2} scale={0.86} />
        <Tree x={2} z={3} scale={0.92} />
        <Tree x={-3} z={2} scale={0.82} />
        <Turbine x={3} z={-1} scale={0.96} />
        <Turbine x={4} z={0} scale={0.74} />
        <SolarPanel x={-4} z={0} />
        <SolarPanel x={-3} z={1} />
        <SolarPanel x={-2} z={1} />
      </group>

      <CloudCluster position={[-2.8, 0.62, -1.6]} scale={0.72} />
      <CloudCluster position={[2.78, 0.48, -1.9]} scale={0.64} />
      <CloudCluster position={[2.32, -0.56, 1.86]} scale={0.54} />
    </Float>
  );
}

export default function HeroPlanet() {
  return (
    <div className="hero-canvas">
      <Canvas
        shadows
        dpr={[1, 1.8]}
        camera={{ position: [4.8, 4.0, 6.2], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.42} />
          <directionalLight position={[4.4, 6.8, 4.2]} intensity={2.9} castShadow shadow-mapSize={[1024, 1024]} />
          <pointLight position={[-3.8, 3.2, 3.6]} intensity={1.5} color="#ddf6e9" />
          <EcoPlanetModel />
          <ContactShadows position={[0, -1.28, 0]} scale={7.4} blur={2.8} opacity={0.18} far={3} />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.08}
            minPolarAngle={Math.PI / 3.25}
            maxPolarAngle={Math.PI / 2.18}
            rotateSpeed={0.32}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
