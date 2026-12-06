import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import SolarSystem from "./SolarSystem";
import { systems } from "../data/content";

const sectionIds = ["home", "skills", "experience", "projects", "highlights", "connect"];

const camPath = new THREE.CatmullRomCurve3(
  systems.map((s) => new THREE.Vector3(s.position[0], s.position[1] + 3.5, s.position[2] + 12))
);
const lookPath = new THREE.CatmullRomCurve3(systems.map((s) => new THREE.Vector3(...s.position)));
const look = new THREE.Vector3();

function stationFromScroll() {
  const centers = sectionIds.map((id) => {
    const el = document.getElementById(id);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return r.top + window.scrollY + r.height / 2;
  });
  if (centers.some((c) => c === null)) return null;
  const s = window.scrollY + window.innerHeight / 2;
  if (s <= centers[0]) return 0;
  for (let i = 0; i < centers.length - 1; i++) {
    if (s < centers[i + 1]) return i + (s - centers[i]) / (centers[i + 1] - centers[i]);
  }
  return centers.length - 1;
}

function Rig({ stars }) {
  const progress = useRef(0);
  useFrame((state, dt) => {
    const st = stationFromScroll();
    const target = st === null ? 0 : st / (systems.length - 1);
    progress.current = THREE.MathUtils.damp(progress.current, target, 3, dt);
    const p = THREE.MathUtils.clamp(progress.current, 0, 1);
    camPath.getPoint(p, state.camera.position);
    lookPath.getPoint(p, look);
    state.camera.lookAt(look);
    if (stars.current) stars.current.position.copy(state.camera.position);
  });
  return null;
}

export default function Scene() {
  const stars = useRef();
  return (
    <div className="scene-canvas">
      <Canvas camera={{ fov: 60, near: 0.1, far: 800, position: [0, 3.5, 12] }} dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "high-performance" }}>
        <color attach="background" args={["#02030a"]} />
        <ambientLight intensity={0.3} />
        <group ref={stars}><Stars radius={200} depth={60} count={4000} factor={5} fade speed={0.5} /></group>
        {systems.map((s) => <SolarSystem key={s.id} system={s} />)}
        <Rig stars={stars} />
      </Canvas>
    </div>
  );
}
