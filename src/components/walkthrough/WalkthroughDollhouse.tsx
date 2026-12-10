"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Edges } from "@react-three/drei";
import * as THREE from "three";
import { animate } from "motion";
import { threeEffect } from "motion/three";
import { WALKTHROUGH_STOPS } from "@/data/walkthrough";

let threeEffectRegistered = false;

interface WalkthroughDollhouseProps {
  activeIndex: number;
  scrollProgressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  inView: boolean;
  onReady: () => void;
}

const WALL_HEIGHT = 1.42;
const WALL_THICK = 0.12;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function mapProgressToSplineU(progress: number, stopCount: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const raw = clamped * stopCount;
  const seg = Math.min(stopCount - 1, Math.floor(raw));
  const local = raw - seg;

  if (seg >= stopCount - 1) {
    return stopCount - 1;
  }

  // Brief viewing dwell in each room before smoothly gliding along the spline to the next
  const dwell = 0.32;
  if (local <= dwell) {
    return seg + (local / dwell) * 0.08;
  }
  const glideT = (local - dwell) / (1 - dwell);
  return seg + 0.08 + easeInOutCubic(glideT) * 0.92;
}

interface ArchBlockProps {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  edgeColor?: string;
  edges?: boolean;
  isHighlighted?: boolean;
  roughness?: number;
  metalness?: number;
  opacity?: number;
  rotation?: [number, number, number];
}

function ArchBlock({
  position,
  size,
  color = "#F3F1EC",
  edgeColor = "#1D1B18",
  edges = true,
  isHighlighted = false,
  roughness = 0.9,
  metalness = 0.0,
  opacity = 1,
  rotation,
}: ArchBlockProps) {
  const transparent = opacity < 1;
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        transparent={transparent}
        opacity={opacity}
        depthWrite={!transparent}
        emissive={isHighlighted ? "#F4F2EE" : "#000000"}
        emissiveIntensity={isHighlighted ? 0.12 : 0}
      />
      {edges ? <Edges threshold={15} color={edgeColor} /> : null}
    </mesh>
  );
}

interface ArchCylinderProps {
  position: [number, number, number];
  args: [number, number, number, number?];
  color: string;
  roughness?: number;
  metalness?: number;
  isHighlighted?: boolean;
  rotation?: [number, number, number];
}

function ArchCylinder({
  position,
  args,
  color,
  roughness = 0.85,
  metalness = 0.0,
  isHighlighted = false,
  rotation,
}: ArchCylinderProps) {
  return (
    <mesh position={position} rotation={rotation}>
      <cylinderGeometry args={args} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={isHighlighted ? "#F4F2EE" : "#000000"}
        emissiveIntensity={isHighlighted ? 0.1 : 0}
      />
    </mesh>
  );
}

function KotaFloorGrid() {
  const xLines = [-4.1, -3.2, -2.3, -1.0, -0.1, 0.8, 1.7, 2.6, 3.5, 4.4];
  const zLines = [-3.2, -2.3, -1.4, -0.5, 0.4, 1.3, 2.2, 3.1];
  return (
    <group>
      {xLines.map((x) => (
        <mesh key={`gx-${x}`} position={[x, 0.021, 0]}>
          <boxGeometry args={[0.012, 0.002, 7.85]} />
          <meshBasicMaterial color="#C6C0B4" />
        </mesh>
      ))}
      {zLines.map((z) => (
        <mesh key={`gz-${z}`} position={[0, 0.021, z]}>
          <boxGeometry args={[9.85, 0.002, 0.012]} />
          <meshBasicMaterial color="#C6C0B4" />
        </mesh>
      ))}
    </group>
  );
}

function WalnutDoor({
  position,
  width = 0.86,
  height = 1.32,
  facing = "x+",
  isHighlighted = false,
  withDeadbolt = false,
}: {
  position: [number, number, number];
  width?: number;
  height?: number;
  facing?: "x+" | "x-" | "z+" | "z-";
  isHighlighted?: boolean;
  withDeadbolt?: boolean;
}) {
  const rotY =
    facing === "x+"
      ? Math.PI / 2
      : facing === "x-"
        ? -Math.PI / 2
        : facing === "z-"
          ? Math.PI
          : 0;

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Dark walnut architrave frame protruding cleanly past 0.12 wall */}
      <ArchBlock
        position={[-width / 2 - 0.02, height / 2, 0]}
        size={[0.045, height + 0.02, 0.15]}
        color="#4B3423"
        edges={false}
      />
      <ArchBlock
        position={[width / 2 + 0.02, height / 2, 0]}
        size={[0.045, height + 0.02, 0.15]}
        color="#4B3423"
        edges={false}
      />
      <ArchBlock
        position={[0, height + 0.015, 0]}
        size={[width + 0.09, 0.045, 0.15]}
        color="#4B3423"
        edges={false}
      />
      {/* Flush walnut door leaf proud of wall face on both sides */}
      <ArchBlock
        position={[0, height / 2, 0]}
        size={[width, height, 0.132]}
        color="#6E4A2F"
        edgeColor="#2D1E13"
        isHighlighted={isHighlighted}
      />
      {/* Vertical plank groove lines on both faces */}
      <ArchBlock
        position={[-width * 0.2, height / 2, 0]}
        size={[0.014, height - 0.08, 0.136]}
        color="#432C1C"
        edges={false}
      />
      {/* Black lever handles on both faces */}
      <ArchBlock
        position={[width * 0.34, 0.62, 0]}
        size={[0.1, 0.022, 0.158]}
        color="#1D1C1A"
        edges={false}
      />
      {withDeadbolt ? (
        <ArchCylinder
          position={[width * 0.36, 0.54, 0]}
          args={[0.022, 0.022, 0.146, 12]}
          rotation={[Math.PI / 2, 0, 0]}
          color="#1D1C1A"
        />
      ) : null}
    </group>
  );
}

function BalconySlider({
  position,
  width,
  panels = 2,
  isHighlighted = false,
  facingZ = true,
  curtainSign = -1,
}: {
  position: [number, number, number];
  width: number;
  panels?: number;
  isHighlighted?: boolean;
  facingZ?: boolean;
  curtainSign?: 1 | -1;
}) {
  const height = 1.32;
  const panelW = width / panels;
  const rotY = facingZ ? 0 : Math.PI / 2;

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Dark charcoal outer sill & top track */}
      <ArchBlock
        position={[0, 0.03, 0]}
        size={[width + 0.06, 0.06, 0.09]}
        color="#2A2D30"
        edges={false}
      />
      <ArchBlock
        position={[0, height - 0.02, 0]}
        size={[width + 0.06, 0.05, 0.09]}
        color="#2A2D30"
        edges={false}
      />
      {/* Vertical mullions & translucent glass */}
      {Array.from({ length: panels + 1 }).map((_, idx) => {
        const x = -width / 2 + idx * panelW;
        return (
          <ArchBlock
            key={`m-${idx}`}
            position={[x, height / 2, 0]}
            size={[0.05, height, 0.08]}
            color="#2A2D30"
            edges={false}
          />
        );
      })}
      <ArchBlock
        position={[0, height / 2, 0]}
        size={[width - 0.04, height - 0.08, 0.02]}
        color="#DDE5E8"
        edges={false}
        opacity={0.28}
        roughness={0.2}
      />
      {/* Sheer off-white gathered curtains on interior side */}
      {[-width / 2 + 0.22, width / 2 - 0.22].map((cx, side) => (
        <group key={`curtain-${side}`} position={[cx, height / 2, curtainSign * 0.09]}>
          {[-0.09, -0.03, 0.03, 0.09].map((fold, fIdx) => (
            <ArchBlock
              key={fIdx}
              position={[fold, 0, fIdx % 2 === 0 ? 0.015 : -0.01]}
              size={[0.055, height - 0.04, 0.06]}
              color="#EDE8DD"
              edges={false}
              opacity={0.82}
              isHighlighted={isHighlighted}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function BalconyBalustrade({
  position,
  width,
}: {
  position: [number, number, number];
  width: number;
}) {
  const count = Math.max(4, Math.floor(width / 0.26));
  const step = width / count;
  return (
    <group position={position}>
      {/* Low concrete curb */}
      <ArchBlock
        position={[0, 0.06, 0]}
        size={[width, 0.12, 0.09]}
        color="#E5E1D8"
      />
      {/* Charcoal top handrail */}
      <ArchBlock
        position={[0, 0.62, 0]}
        size={[width, 0.04, 0.06]}
        color="#2E3033"
        edges={false}
      />
      {/* Vertical steel balusters */}
      {Array.from({ length: count + 1 }).map((_, idx) => (
        <ArchBlock
          key={idx}
          position={[-width / 2 + idx * step, 0.36, 0]}
          size={[0.022, 0.5, 0.022]}
          color="#46494D"
          edges={false}
        />
      ))}
    </group>
  );
}

function SplitAC({
  position,
  rotation,
  isHighlighted = false,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  isHighlighted?: boolean;
}) {
  return (
    <group position={position} rotation={rotation}>
      <ArchBlock
        position={[0, 0, 0]}
        size={[0.88, 0.17, 0.16]}
        color="#F9F8F5"
        edgeColor="#C7C3B9"
        isHighlighted={isHighlighted}
      />
      {/* Dark horizontal louver vent */}
      <ArchBlock
        position={[0, -0.055, 0.072]}
        size={[0.78, 0.024, 0.025]}
        color="#2F2E2B"
        edges={false}
      />
    </group>
  );
}

function PottedRubberPlant({
  position,
  isHighlighted = false,
}: {
  position: [number, number, number];
  isHighlighted?: boolean;
}) {
  const leaves: Array<{
    pos: [number, number, number];
    rot: [number, number, number];
    scale: [number, number, number];
  }> = [
    { pos: [0, 0.56, 0], rot: [0.1, 0, 0.1], scale: [0.13, 0.015, 0.2] },
    { pos: [-0.11, 0.49, 0.05], rot: [0.3, 0.4, 0.5], scale: [0.12, 0.015, 0.19] },
    { pos: [0.11, 0.5, -0.04], rot: [-0.3, -0.3, -0.45], scale: [0.12, 0.015, 0.19] },
    { pos: [0.04, 0.43, 0.12], rot: [0.55, 0.1, -0.2], scale: [0.11, 0.015, 0.18] },
    { pos: [-0.06, 0.41, -0.11], rot: [-0.5, -0.2, 0.25], scale: [0.11, 0.015, 0.18] },
    { pos: [0.12, 0.36, 0.08], rot: [0.4, 0.6, -0.5], scale: [0.1, 0.015, 0.16] },
    { pos: [-0.12, 0.35, -0.04], rot: [-0.2, -0.5, 0.5], scale: [0.1, 0.015, 0.16] },
  ];

  return (
    <group position={position}>
      {/* Matte grey-sage cylindrical planter pot */}
      <ArchCylinder
        position={[0, 0.14, 0]}
        args={[0.145, 0.125, 0.24, 16]}
        color="#7C8378"
        isHighlighted={isHighlighted}
      />
      {/* Soil disc */}
      <ArchCylinder
        position={[0, 0.255, 0]}
        args={[0.132, 0.132, 0.015, 16]}
        color="#4B3E31"
      />
      {/* Main woody stem */}
      <ArchCylinder
        position={[0, 0.39, 0]}
        args={[0.014, 0.018, 0.32, 8]}
        color="#5C4938"
      />
      {/* Broad dark-green Ficus leaves */}
      {leaves.map((leaf, idx) => (
        <ArchBlock
          key={idx}
          position={leaf.pos}
          rotation={leaf.rot}
          size={leaf.scale}
          color={idx % 2 === 0 ? "#466242" : "#516E4C"}
          edges={false}
          isHighlighted={isHighlighted}
        />
      ))}
    </group>
  );
}

function CaneDiningChair({
  position,
  facing = 1,
  woodColor,
  seatColor,
  caneColor,
  isHighlighted,
}: {
  position: [number, number, number];
  facing?: 1 | -1;
  woodColor: string;
  seatColor: string;
  caneColor: string;
  isHighlighted: boolean;
}) {
  return (
    <group position={position} rotation={[0, facing === 1 ? 0 : Math.PI, 0]}>
      {/* 4 slender legs */}
      {[
        [-0.17, 0.21, -0.17],
        [0.17, 0.21, -0.17],
        [-0.17, 0.21, 0.17],
        [0.17, 0.21, 0.17],
      ].map((pos, i) => (
        <ArchBlock
          key={i}
          position={pos as [number, number, number]}
          size={[0.035, 0.42, 0.035]}
          color={woodColor}
          edges={false}
          isHighlighted={isHighlighted}
        />
      ))}
      {/* Seat frame + pale cushion */}
      <ArchBlock
        position={[0, 0.42, 0]}
        size={[0.4, 0.04, 0.4]}
        color={woodColor}
        edges={false}
        isHighlighted={isHighlighted}
      />
      <ArchBlock
        position={[0, 0.45, 0]}
        size={[0.37, 0.03, 0.37]}
        color={seatColor}
        edges={false}
        isHighlighted={isHighlighted}
      />
      {/* Backrest stiles, top rail & woven cane insert */}
      <ArchBlock
        position={[-0.17, 0.62, -0.17]}
        size={[0.035, 0.38, 0.035]}
        color={woodColor}
        edges={false}
      />
      <ArchBlock
        position={[0.17, 0.62, -0.17]}
        size={[0.035, 0.38, 0.035]}
        color={woodColor}
        edges={false}
      />
      <ArchBlock
        position={[0, 0.79, -0.17]}
        size={[0.38, 0.045, 0.035]}
        color={woodColor}
        edges={false}
      />
      <ArchBlock
        position={[0, 0.64, -0.17]}
        size={[0.3, 0.24, 0.02]}
        color={caneColor}
        edges={false}
        isHighlighted={isHighlighted}
      />
    </group>
  );
}

function ApartmentMaquette({
  activeIndex,
  scrollProgressRef,
  pointerRef,
  onReady,
}: {
  activeIndex: number;
  scrollProgressRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  onReady: () => void;
}) {
  const { camera, scene } = useThree();
  const maquetteGroupRef = useRef<THREE.Group>(null);
  const focusLightRef = useRef<THREE.PointLight>(null);
  const smoothedURef = useRef(0);
  const smoothPointerRef = useRef({ x: 0, y: 0 });
  const scratchRef = useRef({
    camPos: new THREE.Vector3(),
    lookTarget: new THREE.Vector3(),
    lightPos: new THREE.Vector3(),
  });

  const { posCurve, lookCurve, roomCurve, stopCount } = useMemo(() => {
    const posPoints = WALKTHROUGH_STOPS.map(
      (s) => new THREE.Vector3(...s.cameraPos)
    );
    const lookPoints = WALKTHROUGH_STOPS.map(
      (s) => new THREE.Vector3(...s.lookAt)
    );
    const roomPoints = WALKTHROUGH_STOPS.map(
      (s) => new THREE.Vector3(...s.roomCenter)
    );
    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, "centripetal"),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, "centripetal"),
      roomCurve: new THREE.CatmullRomCurve3(roomPoints, false, "centripetal"),
      stopCount: WALKTHROUGH_STOPS.length,
    };
  }, []);

  useEffect(() => {
    if (!threeEffectRegistered) {
      animate.addEffect(threeEffect);
      threeEffectRegistered = true;
    }

    const { camPos, lookTarget } = scratchRef.current;
    const initialT = 0;
    posCurve.getPoint(initialT, camPos);
    lookCurve.getPoint(initialT, lookTarget);
    camera.position.copy(camPos);
    camera.lookAt(lookTarget);

    let entranceAnim: ReturnType<typeof animate> | undefined;
    if (maquetteGroupRef.current) {
      maquetteGroupRef.current.position.y = -0.22;
      maquetteGroupRef.current.rotation.y = -0.05;
      entranceAnim = animate(
        maquetteGroupRef.current,
        { y: 0, rotateY: 0 },
        { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
      );
    }

    onReady();
    return () => {
      entranceAnim?.stop();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };
  }, [camera, lookCurve, onReady, posCurve, scene]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetU = mapProgressToSplineU(scrollProgressRef.current, stopCount);
    smoothedURef.current = THREE.MathUtils.damp(
      smoothedURef.current,
      targetU,
      6.5,
      dt
    );

    const t = Math.max(
      0,
      Math.min(1, smoothedURef.current / Math.max(1, stopCount - 1))
    );
    const { camPos, lookTarget, lightPos } = scratchRef.current;
    posCurve.getPoint(t, camPos);
    lookCurve.getPoint(t, lookTarget);
    roomCurve.getPoint(t, lightPos);

    // Subtle cursor-driven architectural parallax
    smoothPointerRef.current.x = THREE.MathUtils.damp(
      smoothPointerRef.current.x,
      pointerRef.current.x,
      5,
      dt
    );
    smoothPointerRef.current.y = THREE.MathUtils.damp(
      smoothPointerRef.current.y,
      pointerRef.current.y,
      5,
      dt
    );

    camPos.x += smoothPointerRef.current.x * 0.26;
    camPos.y += -smoothPointerRef.current.y * 0.14;
    lookTarget.x += smoothPointerRef.current.x * 0.08;

    camera.position.copy(camPos);
    camera.lookAt(lookTarget);

    if (focusLightRef.current) {
      focusLightRef.current.position.set(lightPos.x, 2.6, lightPos.z);
    }
  });

  const isAll = activeIndex === 5;
  const active = (roomIdx: number) => isAll || activeIndex === roomIdx;
  const tone = (roomIdx: number, baseActive: string, baseDim: string) =>
    active(roomIdx) ? baseActive : baseDim;

  const walnut = (idx: number) => tone(idx, "#8E6240", "#B9A996");
  const walnutDark = (idx: number) => tone(idx, "#6B472C", "#A49583");
  const kotaFloor = (idx: number) => tone(idx, "#DEDAD0", "#D1CDC2");
  const matteWhite = (idx: number) => tone(idx, "#F6F4EF", "#DFDCD4");

  return (
    <group ref={maquetteGroupRef}>
      <pointLight
        ref={focusLightRef}
        position={[-3.4, 2.6, 2.2]}
        intensity={1.1}
        distance={8}
        decay={1.8}
        color="#FFF9EF"
      />
      {/* Structural Concrete Slab Base */}
      <ArchBlock
        position={[0, -0.09, 0]}
        size={[10.2, 0.18, 8.2]}
        color="#E9E6DF"
      />
      {/* South Exterior Balcony Slab (Living & Dining) */}
      <ArchBlock
        position={[1.6, -0.09, 4.45]}
        size={[6.95, 0.18, 0.9]}
        color="#E3DFD6"
      />
      {/* North Exterior Balcony Slab (Master Bedroom) */}
      <ArchBlock
        position={[0.25, -0.09, -4.38]}
        size={[2.9, 0.18, 0.76]}
        color="#E3DFD6"
      />

      {/* Shared Kota stone tile grid across apartment */}
      <KotaFloorGrid />

      {/* ===================================================================== */}
      {/* ROOM 0: ENTRANCE & FOYER (Matches 01-entrance-desktop.webp)           */}
      {/* x: -5.0 .. -1.8, z: +0.6 .. +4.0                                     */}
      {/* ===================================================================== */}
      <group>
        <ArchBlock
          position={[-3.4, 0.01, 2.3]}
          size={[3.1, 0.02, 3.3]}
          color={kotaFloor(0)}
          isHighlighted={active(0)}
          edges={false}
        />
        {/* White modular 6-gang switchboard plate on West entry wall */}
        <ArchBlock
          position={[-4.92, 0.74, 3.55]}
          size={[0.025, 0.16, 0.22]}
          color="#F7F6F2"
          edgeColor="#B9B4A9"
        />
        {/* Main flush solid walnut front door centered in West wall */}
        <WalnutDoor
          position={[-5.0, 0.02, 2.92]}
          width={0.9}
          height={1.32}
          facing="x+"
          isHighlighted={active(0)}
          withDeadbolt
        />
        {/* Built-in walnut shoe bench + cream upholstered seat cushion */}
        <ArchBlock
          position={[-4.65, 0.23, 2.02]}
          size={[0.56, 0.42, 0.84]}
          color={walnut(0)}
          isHighlighted={active(0)}
        />
        <ArchBlock
          position={[-4.65, 0.475, 2.02]}
          size={[0.52, 0.07, 0.8]}
          color={tone(0, "#E0D9CB", "#D3CEC4")}
          isHighlighted={active(0)}
        />
        {/* Tall full-height double-door walnut coat & shoe cabinet */}
        <ArchBlock
          position={[-4.63, 0.69, 1.15]}
          size={[0.6, 1.34, 0.88]}
          color={walnut(0)}
          isHighlighted={active(0)}
        />
        {/* Door seam & two slim vertical dark handles */}
        <ArchBlock
          position={[-4.325, 0.69, 1.15]}
          size={[0.008, 1.28, 0.012]}
          color="#462F1F"
          edges={false}
        />
        <ArchBlock
          position={[-4.32, 0.68, 1.07]}
          size={[0.015, 0.16, 0.018]}
          color="#1D1C1A"
          edges={false}
        />
        <ArchBlock
          position={[-4.32, 0.68, 1.23]}
          size={[0.015, 0.16, 0.018]}
          color="#1D1C1A"
          edges={false}
        />
        {/* Slim walnut foyer console table on 4 tapered legs (right wall) */}
        <ArchBlock
          position={[-2.16, 0.76, 2.92]}
          size={[0.38, 0.045, 1.12]}
          color={walnut(0)}
          isHighlighted={active(0)}
        />
        {[
          [-2.31, 0.38, 2.42],
          [-2.01, 0.38, 2.42],
          [-2.31, 0.38, 3.42],
          [-2.01, 0.38, 3.42],
        ].map((pos, i) => (
          <ArchBlock
            key={i}
            position={pos as [number, number, number]}
            size={[0.04, 0.72, 0.04]}
            color={walnutDark(0)}
            edges={false}
          />
        ))}
        {/* Shallow ceramic catchall tray on console */}
        <ArchCylinder
          position={[-2.16, 0.795, 2.86]}
          args={[0.11, 0.09, 0.025, 16]}
          color={tone(0, "#A9A395", "#B7B3AA")}
          isHighlighted={active(0)}
        />
      </group>

      {/* ===================================================================== */}
      {/* ROOM 1: LIVING & DINING (Matches 02-living-desktop.webp)              */}
      {/* x: -1.8 .. +5.0, z: -0.4 .. +4.0 + South Balcony                      */}
      {/* ===================================================================== */}
      <group>
        <ArchBlock
          position={[1.6, 0.01, 1.8]}
          size={[6.7, 0.02, 4.3]}
          color={kotaFloor(1)}
          isHighlighted={active(1)}
          edges={false}
        />
        {/* Balcony floor finish & charcoal balustrade */}
        <ArchBlock
          position={[1.6, 0.01, 4.4]}
          size={[6.7, 0.02, 0.76]}
          color={tone(1, "#D5D0C5", "#CBC6BC")}
          edges={false}
        />
        <BalconyBalustrade position={[1.6, 0.02, 4.78]} width={6.8} />

        {/* Two sliding glass balcony doors + sheer curtains along z = +4.0 */}
        <BalconySlider
          position={[-0.12, 0.02, 4.0]}
          width={3.14}
          panels={3}
          isHighlighted={active(1)}
          curtainSign={-1}
        />
        <BalconySlider
          position={[3.4, 0.02, 4.0]}
          width={2.52}
          panels={2}
          isHighlighted={active(1)}
          curtainSign={-1}
        />

        {/* Potted Ficus rubber plant beside Living balcony door */}
        <PottedRubberPlant
          position={[-1.35, 0.02, 3.48]}
          isHighlighted={active(1)}
        />

        {/* 3-seater Grey Linen Sofa (tapered wood legs + cushions + 4 accent pillows) */}
        <group position={[0.25, 0.02, 2.9]}>
          {[
            [-1.08, 0.06, -0.36],
            [1.08, 0.06, -0.36],
            [-1.08, 0.06, 0.36],
            [1.08, 0.06, 0.36],
          ].map((pos, i) => (
            <ArchBlock
              key={i}
              position={pos as [number, number, number]}
              size={[0.055, 0.12, 0.055]}
              color={walnutDark(1)}
              edges={false}
            />
          ))}
          {/* Base frame */}
          <ArchBlock
            position={[0, 0.18, 0]}
            size={[2.36, 0.12, 0.88]}
            color={tone(1, "#8D867D", "#B7B2A8")}
            isHighlighted={active(1)}
          />
          {/* 3 seat cushions */}
          {[-0.68, 0, 0.68].map((sx, i) => (
            <ArchBlock
              key={i}
              position={[sx, 0.3, -0.05]}
              size={[0.66, 0.13, 0.74]}
              color={tone(1, "#9E978E", "#C3BEB5")}
              isHighlighted={active(1)}
            />
          ))}
          {/* Left & right armrests */}
          {[-1.09, 1.09].map((ax, i) => (
            <ArchBlock
              key={i}
              position={[ax, 0.39, 0]}
              size={[0.18, 0.3, 0.88]}
              color={tone(1, "#948D84", "#BDB8AF")}
              isHighlighted={active(1)}
            />
          ))}
          {/* Backrest frame & 3 cushions */}
          <ArchBlock
            position={[0, 0.45, 0.36]}
            size={[2.36, 0.48, 0.16]}
            color={tone(1, "#8D867D", "#B7B2A8")}
            isHighlighted={active(1)}
          />
          {[-0.68, 0, 0.68].map((bx, i) => (
            <ArchBlock
              key={i}
              position={[bx, 0.51, 0.24]}
              rotation={[-0.14, 0, 0]}
              size={[0.64, 0.34, 0.14]}
              color={tone(1, "#A39C93", "#C7C2B9")}
              isHighlighted={active(1)}
            />
          ))}
          {/* 4 Accent Throw Pillows: 2 terracotta (#A8472B) + 2 olive (#6F7A4B) */}
          <ArchBlock
            position={[-0.86, 0.45, 0.12]}
            rotation={[-0.25, 0.28, 0.12]}
            size={[0.25, 0.24, 0.08]}
            color={tone(1, "#A8472B", "#B58777")}
            edges={false}
            isHighlighted={active(1)}
          />
          <ArchBlock
            position={[-0.62, 0.43, 0.14]}
            rotation={[-0.2, 0.12, -0.08]}
            size={[0.22, 0.21, 0.07]}
            color={tone(1, "#6E7A4B", "#9A9F89")}
            edges={false}
            isHighlighted={active(1)}
          />
          <ArchBlock
            position={[0.62, 0.43, 0.14]}
            rotation={[-0.2, -0.14, 0.08]}
            size={[0.22, 0.21, 0.07]}
            color={tone(1, "#6E7A4B", "#9A9F89")}
            edges={false}
            isHighlighted={active(1)}
          />
          <ArchBlock
            position={[0.86, 0.45, 0.12]}
            rotation={[-0.25, -0.28, -0.12]}
            size={[0.25, 0.24, 0.08]}
            color={tone(1, "#A8472B", "#B58777")}
            edges={false}
            isHighlighted={active(1)}
          />
        </group>

        {/* Solid Teak Coffee Table on 4 slender legs + book & cup */}
        <group position={[0.25, 0.02, 1.55]}>
          {[
            [-0.5, 0.17, -0.25],
            [0.5, 0.17, -0.25],
            [-0.5, 0.17, 0.25],
            [0.5, 0.17, 0.25],
          ].map((pos, i) => (
            <ArchBlock
              key={i}
              position={pos as [number, number, number]}
              size={[0.045, 0.34, 0.045]}
              color={walnutDark(1)}
              edges={false}
            />
          ))}
          <ArchBlock
            position={[0, 0.36, 0]}
            size={[1.18, 0.045, 0.66]}
            color={walnut(1)}
            isHighlighted={active(1)}
          />
          {/* Book + ceramic cup */}
          <ArchBlock
            position={[-0.12, 0.395, 0.02]}
            size={[0.26, 0.024, 0.19]}
            color="#EFECE4"
            edges={false}
          />
          <ArchCylinder
            position={[-0.12, 0.425, 0.02]}
            args={[0.032, 0.028, 0.045, 12]}
            color="#6F6A61"
          />
        </group>

        {/* Walnut TV Media Console (on legs, with open center bay) */}
        <group position={[0.25, 0.02, -0.11]}>
          {[
            [-0.88, 0.06, -0.15],
            [0.88, 0.06, -0.15],
            [-0.88, 0.06, 0.15],
            [0.88, 0.06, 0.15],
          ].map((pos, i) => (
            <ArchBlock
              key={i}
              position={pos as [number, number, number]}
              size={[0.045, 0.12, 0.045]}
              color={walnutDark(1)}
              edges={false}
            />
          ))}
          {/* Top & bottom planks */}
          <ArchBlock
            position={[0, 0.43, 0]}
            size={[1.96, 0.035, 0.42]}
            color={walnut(1)}
            isHighlighted={active(1)}
          />
          <ArchBlock
            position={[0, 0.135, 0]}
            size={[1.96, 0.035, 0.42]}
            color={walnut(1)}
            edges={false}
          />
          {/* Left & right closed doors + recessed dark center shelf */}
          <ArchBlock
            position={[-0.64, 0.28, 0]}
            size={[0.66, 0.26, 0.4]}
            color={walnut(1)}
            isHighlighted={active(1)}
          />
          <ArchBlock
            position={[0.64, 0.28, 0]}
            size={[0.66, 0.26, 0.4]}
            color={walnut(1)}
            isHighlighted={active(1)}
          />
          <ArchBlock
            position={[0, 0.28, -0.02]}
            size={[0.6, 0.25, 0.34]}
            color="#2E2924"
            edges={false}
          />
          <ArchBlock
            position={[0, 0.27, 0.01]}
            size={[0.6, 0.02, 0.36]}
            color={walnut(1)}
            edges={false}
          />
        </group>

        {/* Wall-mounted Flat Black TV + High Split AC Unit */}
        <ArchBlock
          position={[0.25, 0.88, -0.32]}
          size={[1.46, 0.78, 0.035]}
          color="#1D1E20"
          edgeColor="#0E0E0F"
          roughness={0.35}
        />
        <SplitAC
          position={[1.38, 1.3, -0.26]}
          isHighlighted={active(1)}
        />

        {/* Dining Area: Flat-weave Rug, Teak Table & 4 Cane Chairs */}
        <group position={[3.38, 0.02, 1.75]}>
          <ArchBlock
            position={[0, 0.007, 0]}
            size={[2.55, 0.014, 1.9]}
            color={tone(1, "#D5CCB9", "#CBC5B8")}
            edges={false}
            isHighlighted={active(1)}
          />
          {/* Table legs + tabletop */}
          {[
            [-0.72, 0.35, -0.36],
            [0.72, 0.35, -0.36],
            [-0.72, 0.35, 0.36],
            [0.72, 0.35, 0.36],
          ].map((pos, i) => (
            <ArchBlock
              key={i}
              position={pos as [number, number, number]}
              size={[0.05, 0.7, 0.05]}
              color={walnutDark(1)}
              edges={false}
            />
          ))}
          <ArchBlock
            position={[0, 0.72, 0]}
            size={[1.66, 0.048, 0.94]}
            color={walnut(1)}
            isHighlighted={active(1)}
          />
          {/* Small centerpiece tray/bowl */}
          <ArchCylinder
            position={[0, 0.76, 0]}
            args={[0.1, 0.07, 0.04, 14]}
            color="#B4ADA0"
          />

          {/* 4 Teak & Woven-Cane Chairs */}
          <CaneDiningChair
            position={[-0.44, 0, -0.66]}
            facing={1}
            woodColor={walnut(1)}
            seatColor={tone(1, "#DCD4C4", "#CCC7BC")}
            caneColor={tone(1, "#C9AF86", "#BEB4A2")}
            isHighlighted={active(1)}
          />
          <CaneDiningChair
            position={[0.44, 0, -0.66]}
            facing={1}
            woodColor={walnut(1)}
            seatColor={tone(1, "#DCD4C4", "#CCC7BC")}
            caneColor={tone(1, "#C9AF86", "#BEB4A2")}
            isHighlighted={active(1)}
          />
          <CaneDiningChair
            position={[-0.44, 0, 0.66]}
            facing={-1}
            woodColor={walnut(1)}
            seatColor={tone(1, "#DCD4C4", "#CCC7BC")}
            caneColor={tone(1, "#C9AF86", "#BEB4A2")}
            isHighlighted={active(1)}
          />
          <CaneDiningChair
            position={[0.44, 0, 0.66]}
            facing={-1}
            woodColor={walnut(1)}
            seatColor={tone(1, "#DCD4C4", "#CCC7BC")}
            caneColor={tone(1, "#C9AF86", "#BEB4A2")}
            isHighlighted={active(1)}
          />
        </group>
      </group>

      {/* ===================================================================== */}
      {/* ROOM 2: POOJA UNIT (Matches 03-pooja-desktop.webp)                    */}
      {/* Recessed niche at x: +3.55 .. +4.75, z: -2.15 .. -1.48 facing +Z      */}
      {/* ===================================================================== */}
      <group>
        <ArchBlock
          position={[4.15, 0.01, -1.25]}
          size={[1.55, 0.02, 1.7]}
          color={kotaFloor(2)}
          isHighlighted={active(2)}
          edges={false}
        />
        {/* Recessed alcove inner walls & walnut casing */}
        <ArchBlock
          position={[3.53, WALL_HEIGHT / 2, -1.82]}
          size={[0.1, WALL_HEIGHT, 0.68]}
          color="#F3F1EC"
        />
        <ArchBlock
          position={[4.77, WALL_HEIGHT / 2, -1.82]}
          size={[0.1, WALL_HEIGHT, 0.68]}
          color="#F3F1EC"
        />
        {/* Walnut inner surround & top lintel inside niche */}
        <ArchBlock
          position={[4.15, 0.85, -2.07]}
          size={[1.14, 1.08, 0.03]}
          color={walnutDark(2)}
          edges={false}
          isHighlighted={active(2)}
        />
        <ArchBlock
          position={[4.15, 1.36, -1.78]}
          size={[1.14, 0.06, 0.56]}
          color={walnut(2)}
          isHighlighted={active(2)}
        />
        {/* Floating walnut drawer cabinet box (clear off floor!) */}
        <ArchBlock
          position={[4.15, 0.36, -1.78]}
          size={[1.1, 0.19, 0.48]}
          color={walnut(2)}
          isHighlighted={active(2)}
        />
        {/* Drawer reveal groove */}
        <ArchBlock
          position={[4.15, 0.415, -1.535]}
          size={[1.06, 0.014, 0.012]}
          color="#462F1F"
          edges={false}
        />
        {/* Left & Right wooden jaali lattice screens */}
        {[3.62, 4.68].map((jx, sIdx) => (
          <group key={sIdx} position={[jx, 0.88, -1.78]}>
            {[-0.18, -0.06, 0.06, 0.18].map((jz, vIdx) => (
              <ArchBlock
                key={`jv-${vIdx}`}
                position={[0, 0, jz]}
                size={[0.022, 0.86, 0.022]}
                color={walnut(2)}
                edges={false}
                isHighlighted={active(2)}
              />
            ))}
            {[-0.3, -0.15, 0, 0.15, 0.3].map((jy, hIdx) => (
              <ArchBlock
                key={`jh-${hIdx}`}
                position={[0, jy, 0]}
                size={[0.022, 0.02, 0.44]}
                color={walnut(2)}
                edges={false}
                isHighlighted={active(2)}
              />
            ))}
          </group>
        ))}
        {/* Tall white veined marble back slab */}
        <ArchBlock
          position={[4.15, 0.89, -2.03]}
          size={[0.78, 0.88, 0.035]}
          color={tone(2, "#FAF9F6", "#DFDDD7")}
          edgeColor="#C6C2B9"
          isHighlighted={active(2)}
        />
        {/* Subtle marble vein lines */}
        <ArchBlock
          position={[4.02, 0.96, -2.01]}
          rotation={[0, 0, 0.45]}
          size={[0.38, 0.01, 0.004]}
          color="#D8D5CD"
          edges={false}
        />
        <ArchBlock
          position={[4.28, 0.74, -2.01]}
          rotation={[0, 0, -0.35]}
          size={[0.32, 0.008, 0.004]}
          color="#DCD9D1"
          edges={false}
        />
        {/* Thick white marble altar plinth */}
        <ArchBlock
          position={[4.15, 0.505, -1.8]}
          size={[0.76, 0.1, 0.36]}
          color={tone(2, "#FAF9F6", "#DFDDD7")}
          edgeColor="#C6C2B9"
          isHighlighted={active(2)}
        />
        {/* Traditional brass bell (ghanti) & diya lamp */}
        <group position={[4.01, 0.555, -1.78]}>
          <ArchCylinder
            position={[0, 0.035, 0]}
            args={[0.018, 0.038, 0.07, 12]}
            color="#C99D46"
            metalness={0.5}
            roughness={0.3}
          />
          <ArchCylinder
            position={[0, 0.095, 0]}
            args={[0.008, 0.01, 0.06, 8]}
            color="#C99D46"
            metalness={0.5}
            roughness={0.3}
          />
        </group>
        <group position={[4.28, 0.555, -1.76]}>
          <ArchCylinder
            position={[0, 0.015, 0]}
            args={[0.025, 0.018, 0.03, 12]}
            color="#C99D46"
            metalness={0.5}
            roughness={0.3}
          />
          <ArchCylinder
            position={[0, 0.04, 0]}
            args={[0.038, 0.016, 0.022, 12]}
            color="#C99D46"
            metalness={0.5}
            roughness={0.3}
          />
        </group>
      </group>

      {/* ===================================================================== */}
      {/* ROOM 3: MODULAR KITCHEN (Matches 04-kitchen-desktop.webp)             */}
      {/* x: -5.0 .. -1.8, z: -4.0 .. +0.6                                      */}
      {/* ===================================================================== */}
      <group>
        <ArchBlock
          position={[-3.4, 0.01, -1.7]}
          size={[3.1, 0.02, 4.5]}
          color={kotaFloor(3)}
          isHighlighted={active(3)}
          edges={false}
        />

        {/* LEFT RUN (when looking +Z): Cooking zone along x = -2.18 */}
        {/* Dark toe-kick plinth */}
        <ArchBlock
          position={[-2.2, 0.05, -1.8]}
          size={[0.58, 0.06, 3.8]}
          color="#2C2A27"
          edges={false}
        />
        {/* Walnut base cabinets */}
        <ArchBlock
          position={[-2.18, 0.46, -1.8]}
          size={[0.64, 0.76, 3.84]}
          color={walnut(3)}
          isHighlighted={active(3)}
        />
        {/* Off-white quartz countertop & backsplash */}
        <ArchBlock
          position={[-2.18, 0.865, -1.8]}
          size={[0.66, 0.05, 3.86]}
          color={matteWhite(3)}
          isHighlighted={active(3)}
        />
        <ArchBlock
          position={[-1.875, 1.01, -1.8]}
          size={[0.025, 0.24, 3.84]}
          color={matteWhite(3)}
          edges={false}
        />
        {/* Black glass 4-burner gas hob + pan support grates */}
        <ArchBlock
          position={[-2.18, 0.905, -1.72]}
          size={[0.48, 0.03, 0.76]}
          color="#1D1D1C"
          edgeColor="#0E0E0E"
          roughness={0.25}
        />
        {[
          [-2.28, -1.9],
          [-2.08, -1.9],
          [-2.28, -1.54],
          [-2.08, -1.54],
        ].map(([bx, bz], i) => (
          <ArchCylinder
            key={i}
            position={[bx, 0.928, bz]}
            args={[0.055, 0.06, 0.016, 12]}
            color="#3B3A37"
          />
        ))}
        {/* Stainless steel & black wall-mounted chimney hood */}
        <ArchBlock
          position={[-2.14, 1.24, -1.72]}
          size={[0.54, 0.07, 0.82]}
          color="#B5B7B4"
          metalness={0.4}
          roughness={0.35}
          isHighlighted={active(3)}
        />
        <ArchBlock
          position={[-2.02, 1.38, -1.72]}
          size={[0.28, 0.22, 0.34]}
          color="#C2C4C1"
          metalness={0.4}
          roughness={0.35}
          isHighlighted={active(3)}
        />
        {/* Matte off-white handleless upper cabinets flanking chimney */}
        <ArchBlock
          position={[-2.04, 1.28, -2.94]}
          size={[0.34, 0.3, 1.42]}
          color={matteWhite(3)}
          isHighlighted={active(3)}
        />
        <ArchBlock
          position={[-2.04, 1.28, -0.58]}
          size={[0.34, 0.3, 1.28]}
          color={matteWhite(3)}
          isHighlighted={active(3)}
        />
        {/* Counter props: spice canisters & small vase with greenery */}
        <ArchCylinder
          position={[-2.15, 0.935, -2.85]}
          args={[0.045, 0.045, 0.09, 12]}
          color="#D5CFC3"
        />
        <ArchCylinder
          position={[-2.24, 0.925, -2.98]}
          args={[0.04, 0.04, 0.07, 12]}
          color="#B6A891"
        />
        <ArchCylinder
          position={[-2.16, 0.94, -0.62]}
          args={[0.045, 0.055, 0.1, 12]}
          color="#E2DDD3"
        />
        <ArchCylinder
          position={[-2.16, 1.03, -0.62]}
          args={[0.08, 0.02, 0.12, 8]}
          color="#4E6949"
        />

        {/* RIGHT RUN (when looking +Z): Wet/Sink zone along West exterior x = -4.62 */}
        <ArchBlock
          position={[-4.6, 0.05, -1.8]}
          size={[0.58, 0.06, 3.8]}
          color="#2C2A27"
          edges={false}
        />
        <ArchBlock
          position={[-4.62, 0.46, -1.8]}
          size={[0.64, 0.76, 3.84]}
          color={walnut(3)}
          isHighlighted={active(3)}
        />
        <ArchBlock
          position={[-4.62, 0.865, -1.8]}
          size={[0.66, 0.05, 3.86]}
          color={matteWhite(3)}
          isHighlighted={active(3)}
        />
        {/* Stainless steel sink + grooved drainboard + gooseneck tap */}
        <ArchBlock
          position={[-4.6, 0.896, -1.65]}
          size={[0.46, 0.015, 0.86]}
          color="#C2C4C0"
          metalness={0.45}
          roughness={0.35}
        />
        <ArchBlock
          position={[-4.6, 0.902, -1.82]}
          size={[0.36, 0.01, 0.42]}
          color="#767874"
          edges={false}
          metalness={0.45}
          roughness={0.4}
        />
        <ArchCylinder
          position={[-4.82, 1.0, -1.82]}
          args={[0.014, 0.016, 0.2, 8]}
          color="#C8CAC6"
          metalness={0.6}
          roughness={0.25}
        />
        <ArchBlock
          position={[-4.74, 1.09, -1.82]}
          size={[0.16, 0.02, 0.02]}
          color="#C8CAC6"
          edges={false}
          metalness={0.6}
          roughness={0.25}
        />
        {/* Dark-framed frosted kitchen window centered in West exterior wall */}
        <group position={[-5.0, 1.14, -1.65]}>
          <ArchBlock
            position={[0, 0, 0]}
            size={[0.13, 0.46, 1.24]}
            color="#2A2D30"
            edges={false}
          />
          <ArchBlock
            position={[0, 0, 0]}
            size={[0.04, 0.38, 1.12]}
            color="#EEF1F2"
            edges={false}
            opacity={0.82}
            isHighlighted={active(3)}
          />
        </group>
        {/* Matte off-white upper cabinet (foreground right) + switchboard */}
        <ArchBlock
          position={[-4.76, 1.28, -3.02]}
          size={[0.34, 0.3, 1.22]}
          color={matteWhite(3)}
          isHighlighted={active(3)}
        />
        <ArchBlock
          position={[-4.92, 0.98, -2.55]}
          size={[0.02, 0.09, 0.16]}
          color="#F7F6F2"
          edgeColor="#C6C1B7"
        />
      </group>

      {/* ===================================================================== */}
      {/* ROOM 4: MASTER BEDROOM (Matches 05-bedroom-desktop.webp)              */}
      {/* x: -1.8 .. +2.0, z: -4.0 .. -0.4 + North Balcony                      */}
      {/* ===================================================================== */}
      <group>
        <ArchBlock
          position={[0.1, 0.01, -2.2]}
          size={[3.7, 0.02, 3.5]}
          color={kotaFloor(4)}
          isHighlighted={active(4)}
          edges={false}
        />
        {/* North Exterior Balcony slab & balustrade */}
        <ArchBlock
          position={[0.25, 0.01, -4.35]}
          size={[2.75, 0.02, 0.64]}
          color={tone(4, "#D5D0C5", "#CBC6BC")}
          edges={false}
        />
        <BalconyBalustrade position={[0.25, 0.02, -4.68]} width={2.75} />

        {/* Full-height 6-door Built-in Wardrobe along South wall (LEFT when looking -X) */}
        <group position={[-0.1, 0.02, -0.74]}>
          {/* Outer Left Bay: 2 matte off-white doors + walnut loft */}
          <ArchBlock
            position={[-0.98, 0.54, 0]}
            size={[0.94, 1.04, 0.56]}
            color={matteWhite(4)}
            isHighlighted={active(4)}
          />
          <ArchBlock
            position={[-0.98, 1.23, 0]}
            size={[0.94, 0.32, 0.56]}
            color={walnut(4)}
            isHighlighted={active(4)}
          />
          {/* Center Bay: 2 walnut doors + walnut loft */}
          <ArchBlock
            position={[0, 0.54, 0]}
            size={[0.94, 1.04, 0.56]}
            color={walnut(4)}
            isHighlighted={active(4)}
          />
          <ArchBlock
            position={[0, 1.23, 0]}
            size={[0.94, 0.32, 0.56]}
            color={walnut(4)}
            isHighlighted={active(4)}
          />
          {/* Outer Right Bay: 2 matte off-white doors + walnut loft */}
          <ArchBlock
            position={[0.98, 0.54, 0]}
            size={[0.94, 1.04, 0.56]}
            color={matteWhite(4)}
            isHighlighted={active(4)}
          />
          <ArchBlock
            position={[0.98, 1.23, 0]}
            size={[0.94, 0.32, 0.56]}
            color={walnut(4)}
            isHighlighted={active(4)}
          />
          {/* Slim dark vertical door handles & center door seams across all 3 bays */}
          {[-0.98, 0, 0.98].map((sx, i) => (
            <ArchBlock
              key={`seam-${i}`}
              position={[sx, 0.54, -0.283]}
              size={[0.008, 1.0, 0.006]}
              color="#554A3E"
              edges={false}
            />
          ))}
          {[-1.02, -0.94, -0.04, 0.04, 0.94, 1.02].map((hx, i) => (
            <ArchBlock
              key={i}
              position={[hx, 0.56, -0.286]}
              size={[0.014, 0.16, 0.015]}
              color="#22201D"
              edges={false}
            />
          ))}
        </group>

        {/* Platform Bed, Grey Linen Headboard, Terracotta Throw, Nightstands & Rug */}
        <group position={[-0.68, 0.02, -2.42]}>
          {/* Woven beige/jute rug in front of bed */}
          <ArchBlock
            position={[1.44, 0.007, 0]}
            size={[1.18, 0.014, 2.18]}
            color={tone(4, "#D5CCB9", "#CBC5B8")}
            edges={false}
            isHighlighted={active(4)}
          />
          {/* Recessed dark plinth + walnut platform bed frame */}
          <ArchBlock
            position={[0, 0.05, 0]}
            size={[1.76, 0.1, 1.42]}
            color="#463222"
            edges={false}
          />
          <ArchBlock
            position={[0, 0.14, 0]}
            size={[2.08, 0.1, 1.72]}
            color={walnut(4)}
            isHighlighted={active(4)}
          />
          {/* Walnut-trimmed grey linen upholstered headboard */}
          <ArchBlock
            position={[-1.03, 0.52, 0]}
            size={[0.09, 0.78, 1.74]}
            color={walnut(4)}
            isHighlighted={active(4)}
          />
          <ArchBlock
            position={[-0.98, 0.53, 0]}
            size={[0.04, 0.66, 1.62]}
            color={tone(4, "#928D85", "#BEB9B0")}
            edges={false}
            isHighlighted={active(4)}
          />
          {/* White mattress + crisp off-white duvet */}
          <ArchBlock
            position={[0.02, 0.255, 0]}
            size={[1.92, 0.14, 1.56]}
            color={tone(4, "#F6F4EE", "#E2DFD7")}
            isHighlighted={active(4)}
          />
          {/* 2 white pillows */}
          <ArchBlock
            position={[-0.72, 0.36, -0.36]}
            size={[0.38, 0.08, 0.58]}
            color="#FAF8F4"
            edgeColor="#D4CFC4"
          />
          <ArchBlock
            position={[-0.72, 0.36, 0.36]}
            size={[0.38, 0.08, 0.58]}
            color="#FAF8F4"
            edgeColor="#D4CFC4"
          />
          {/* Terracotta/rust woven throw blanket draped across foot of bed */}
          <ArchBlock
            position={[0.6, 0.27, 0]}
            size={[0.56, 0.15, 1.6]}
            color={tone(4, "#B56A51", "#BD9586")}
            edges={false}
            isHighlighted={active(4)}
          />

          {/* 2 Matching Walnut Bedside Nightstands + subtle tabletop accents */}
          {[-1.1, 1.1].map((nz, idx) => (
            <group key={idx} position={[-0.82, 0, nz]}>
              <ArchBlock
                position={[0, 0.27, 0]}
                size={[0.42, 0.22, 0.42]}
                color={walnut(4)}
                isHighlighted={active(4)}
              />
              {[
                [-0.17, 0.08, -0.17],
                [0.17, 0.08, -0.17],
                [-0.17, 0.08, 0.17],
                [0.17, 0.08, 0.17],
              ].map((lp, lIdx) => (
                <ArchBlock
                  key={lIdx}
                  position={lp as [number, number, number]}
                  size={[0.035, 0.16, 0.035]}
                  color={walnutDark(4)}
                  edges={false}
                />
              ))}
              {idx === 0 ? (
                <ArchCylinder
                  position={[0, 0.405, 0]}
                  args={[0.055, 0.035, 0.045, 12]}
                  color="#D2CBC0"
                />
              ) : (
                <ArchBlock
                  position={[0, 0.395, 0]}
                  size={[0.14, 0.025, 0.18]}
                  color="#E8E4DA"
                  edges={false}
                />
              )}
            </group>
          ))}
        </group>

        {/* Balcony Window + Sheer Curtains (inside bedroom +Z) + Split AC */}
        <BalconySlider
          position={[0.25, 0.02, -4.0]}
          width={2.0}
          panels={2}
          isHighlighted={active(4)}
          curtainSign={1}
        />
        <SplitAC
          position={[0.25, 1.31, -3.86]}
          isHighlighted={active(4)}
        />
      </group>

      {/* ===================================================================== */}
      {/* CORRIDOR & NORTH-EAST UTILITY NOOK (Matches 06-overview-desktop.webp) */}
      {/* Corridor x: +2.0 .. +3.35, z: -4.0 .. -0.4                            */}
      {/* ===================================================================== */}
      <group>
        <ArchBlock
          position={[2.68, 0.01, -2.2]}
          size={[1.3, 0.02, 3.55]}
          color={kotaFloor(5)}
          isHighlighted={active(5)}
          edges={false}
        />
        {/* Utility / Powder room floor */}
        <ArchBlock
          position={[4.15, 0.01, -3.1]}
          size={[1.55, 0.02, 1.75]}
          color={kotaFloor(5)}
          isHighlighted={active(5)}
          edges={false}
        />
        {/* Two tall dark walnut doors on West corridor wall (Master Bed & Bath) */}
        <WalnutDoor
          position={[2.0, 0.02, -1.35]}
          width={0.84}
          height={1.3}
          facing="x+"
          isHighlighted={active(5) || active(4)}
        />
        <WalnutDoor
          position={[2.0, 0.02, -2.95]}
          width={0.78}
          height={1.3}
          facing="x+"
          isHighlighted={active(5)}
        />
        {/* Powder/Utility door on East corridor wall */}
        <WalnutDoor
          position={[3.35, 0.02, -3.0]}
          width={0.74}
          height={1.3}
          facing="x-"
          isHighlighted={active(5)}
        />
        {/* Compact stone vanity counter + basin inside powder nook */}
        <ArchBlock
          position={[4.45, 0.42, -3.62]}
          size={[0.92, 0.8, 0.48]}
          color={walnut(5)}
          isHighlighted={active(5)}
        />
        <ArchBlock
          position={[4.45, 0.84, -3.62]}
          size={[0.94, 0.04, 0.5]}
          color="#F6F4EF"
        />
        <ArchCylinder
          position={[4.45, 0.88, -3.62]}
          args={[0.16, 0.14, 0.05, 16]}
          color="#FAF9F6"
        />
      </group>

      {/* ===================================================================== */}
      {/* ARCHITECTURAL PERIMETER & INTERNAL CUTAWAY WALLS                      */}
      {/* ===================================================================== */}
      {/* North Exterior Wall (z = -4.0) with Master Bedroom balcony window cutout */}
      <ArchBlock
        position={[-2.88, WALL_HEIGHT / 2, -4.0]}
        size={[4.3, WALL_HEIGHT, WALL_THICK]}
      />
      {/* Top lintel beam above bedroom balcony window to support AC */}
      <ArchBlock
        position={[0.25, 1.32, -4.0]}
        size={[2.04, 0.2, WALL_THICK]}
      />
      <ArchBlock
        position={[3.14, WALL_HEIGHT / 2, -4.0]}
        size={[3.78, WALL_HEIGHT, WALL_THICK]}
      />

      {/* West Exterior Wall (x = -5.0) with frosted kitchen window cutout */}
      <ArchBlock
        position={[-5.0, WALL_HEIGHT / 2, -3.14]}
        size={[WALL_THICK, WALL_HEIGHT, 1.78]}
      />
      <ArchBlock
        position={[-5.0, 0.45, -1.65]}
        size={[WALL_THICK, 0.9, 1.24]}
      />
      <ArchBlock
        position={[-5.0, WALL_HEIGHT / 2, 1.48]}
        size={[WALL_THICK, WALL_HEIGHT, 5.1]}
      />

      {/* East Exterior Wall (x = +5.0) */}
      <ArchBlock
        position={[5.0, WALL_HEIGHT / 2, 0]}
        size={[WALL_THICK, WALL_HEIGHT, 8.12]}
      />

      {/* South Edge (z = +4.0): low foyer sill + center pier + right pier */}
      <ArchBlock
        position={[-3.4, 0.19, 4.0]}
        size={[3.26, 0.38, WALL_THICK]}
      />
      <ArchBlock
        position={[1.8, WALL_HEIGHT / 2, 4.0]}
        size={[0.6, WALL_HEIGHT, WALL_THICK]}
      />
      <ArchBlock
        position={[4.85, WALL_HEIGHT / 2, 4.0]}
        size={[0.38, WALL_HEIGHT, WALL_THICK]}
      />

      {/* Internal Structural Partitions */}
      {/* Kitchen / Master Bedroom solid wall (x = -1.8, z = -4.0 .. +0.6) */}
      <ArchBlock
        position={[-1.8, WALL_HEIGHT / 2, -1.7]}
        size={[WALL_THICK, WALL_HEIGHT, 4.6]}
      />
      {/* Kitchen / Foyer divider (z = +0.6) with open kitchen doorway */}
      <ArchBlock
        position={[-4.42, WALL_HEIGHT / 2, 0.6]}
        size={[1.16, WALL_HEIGHT, WALL_THICK]}
      />
      <ArchBlock
        position={[-2.38, WALL_HEIGHT / 2, 0.6]}
        size={[1.16, WALL_HEIGHT, WALL_THICK]}
      />
      {/* Foyer / Living nib wall (x = -1.8, z = +2.0 .. +4.0) */}
      <ArchBlock
        position={[-1.8, WALL_HEIGHT / 2, 3.0]}
        size={[WALL_THICK, WALL_HEIGHT, 2.04]}
      />
      {/* Living / Master Bedroom divider (z = -0.4, x = -1.8 .. +2.0) */}
      <ArchBlock
        position={[0.1, WALL_HEIGHT / 2, -0.4]}
        size={[3.8, WALL_HEIGHT, WALL_THICK]}
      />
      {/* Master Bedroom / Corridor divider (x = +2.0, z = -4.0 .. -0.4) */}
      <ArchBlock
        position={[2.0, WALL_HEIGHT / 2, -2.2]}
        size={[WALL_THICK, WALL_HEIGHT, 3.6]}
      />
      {/* Corridor East wall (x = +3.35, z = -4.0 .. -1.48) */}
      <ArchBlock
        position={[3.35, WALL_HEIGHT / 2, -2.74]}
        size={[WALL_THICK, WALL_HEIGHT, 2.54]}
      />
      {/* Pooja back wall (z = -2.15, x = +3.35 .. +5.0) */}
      <ArchBlock
        position={[4.18, WALL_HEIGHT / 2, -2.15]}
        size={[1.64, WALL_HEIGHT, WALL_THICK]}
      />
    </group>
  );
}

export function WalkthroughDollhouse({
  activeIndex,
  scrollProgressRef,
  pointerRef,
  inView,
  onReady,
}: WalkthroughDollhouseProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      frameloop={inView ? "always" : "never"}
      shadows={false}
      camera={{ position: [-1.85, 4.05, 6.45], fov: 36, near: 0.1, far: 80 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <color attach="background" args={["#E9E6DF"]} />
      <ambientLight intensity={1.12} color="#FFFDF9" />
      <directionalLight position={[6, 12, 7]} intensity={0.82} color="#FFF8EE" />
      <directionalLight position={[-6, 8, -5]} intensity={0.38} color="#EAE6DF" />
      <AdaptiveDpr pixelated={false} />
      <ApartmentMaquette
        activeIndex={activeIndex}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        onReady={onReady}
      />
    </Canvas>
  );
}
