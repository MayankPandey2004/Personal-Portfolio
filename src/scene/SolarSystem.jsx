import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

function Planet({ planet, index }) {
  const orbit = useRef();
  const speed = 0.35 / (1 + index * 0.6);
  useFrame((_, dt) => { orbit.current.rotation.y += dt * speed; });
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[planet.orbit - 0.012, planet.orbit + 0.012, 128]} />
        <meshBasicMaterial color={planet.color} transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
      <group ref={orbit} rotation={[0, index * 1.9, 0]}>
        <mesh position={[planet.orbit, 0, 0]}>
          <sphereGeometry args={[planet.size, 32, 32]} />
          <meshStandardMaterial color={planet.color} roughness={0.8} emissive={planet.color} emissiveIntensity={0.12} />
          <Html center distanceFactor={14} position={[0, planet.size + 0.5, 0]} style={{ pointerEvents: "none" }}>
            <span className="planet-label">{planet.name}</span>
          </Html>
        </mesh>
      </group>
    </>
  );
}

function Belt({ inner, outer, count = 1500 }) {
  const ref = useRef();
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = inner + Math.random() * (outer - inner);
      const a = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.15;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [inner, outer, count]);
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.02; });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.04} color="#8b93a7" transparent opacity={0.7} depthWrite={false} sizeAttenuation />
    </points>
  );
}

export default function SolarSystem({ system }) {
  const { name, color, starSize, position, tilt, planets } = system;
  const star = useRef();
  const maxOrbit = Math.max(...planets.map((p) => p.orbit));
  useFrame(({ clock }) => {
    star.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.5) * 0.03);
  });
  return (
    <group position={position} rotation={[tilt, 0, 0.15]}>
      <pointLight color={color} intensity={120} decay={2} />
      <group ref={star}>
        <mesh>
          <sphereGeometry args={[starSize, 48, 48]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <mesh>
          <sphereGeometry args={[starSize * 1.7, 32, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.14} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
      <Html center distanceFactor={14} position={[0, -starSize - 0.8, 0]} style={{ pointerEvents: "none" }}>
        <span className="star-label">{name}</span>
      </Html>
      {planets.map((p, i) => <Planet key={p.name} planet={p} index={i} />)}
      <Belt inner={maxOrbit + 1} outer={maxOrbit + 2.2} />
    </group>
  );
}
