"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";
import type { Region } from "@/content/testimonies";
import { accentHex } from "@/lib/accent";

const R = 1.6;

function toVec(lat: number, lng: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function Dots() {
  const geo = useMemo(() => {
    const n = 2600;
    const pos = new Float32Array(n * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      pos.set([Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  return (
    <points geometry={geo}>
      <pointsMaterial size={0.026} color="#ffffff" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

function Pin({ region, active, onSelect }: { region: Region; active: boolean; onSelect: (id: string) => void }) {
  const ring = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => toVec(region.lat, region.lng, R * 1.01), [region]);
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos]);
  const color = accentHex[region.accent];

  useFrame(({ clock }) => {
    if (!ring.current) return;
    const s = 1 + ((clock.elapsedTime * 0.8 + region.lat) % 1) * 2.2;
    ring.current.scale.setScalar(s);
    (ring.current.material as THREE.MeshBasicMaterial).opacity = 1 - (s - 1) / 2.2;
  });

  return (
    <group position={pos} quaternion={quat}>
      <mesh
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onSelect(region.id);
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <sphereGeometry args={[active ? 0.09 : 0.06, 20, 20]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.07, 0.085, 40]} />
        <meshBasicMaterial color={color} transparent side={THREE.DoubleSide} />
      </mesh>
      {active && (
        <mesh position={[0, 0, 0.25]}>
          <cylinderGeometry args={[0.006, 0.006, 0.5, 6]} />
          <meshBasicMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}

type LineHandle = { material: THREE.Material & { dashOffset: number } };

function Arc({ from, to, color, delay }: { from: Region; to: Region; color: string; delay: number }) {
  const ref = useRef<LineHandle>(null);
  const [a, b, mid] = useMemo(() => {
    const va = toVec(from.lat, from.lng);
    const vb = toVec(to.lat, to.lng);
    const m = va.clone().add(vb).multiplyScalar(0.5);
    const lift = 1 + va.distanceTo(vb) * 0.32;
    m.normalize().multiplyScalar(R * lift);
    return [va, vb, m];
  }, [from, to]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.material.dashOffset -= dt * (0.5 + delay * 0.1);
  });
  return <QuadraticBezierLine ref={ref as never} start={a} end={b} mid={mid} color={color} lineWidth={2.5} dashed dashScale={12} dashSize={0.7} gapSize={0.35} transparent opacity={0.9} />;
}

const atmosphereFrag = /* glsl */ `
varying vec3 vN;
void main() {
  float d = max(-dot(vN, vec3(0.0, 0.0, 1.0)), 0.0);
  float i = pow(d, 2.2) * 1.4;
  gl_FragColor = vec4(0.23, 0.29, 1.0, 1.0) * i;
}
`;
const atmosphereVert = /* glsl */ `
varying vec3 vN;
void main() {
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

function Atmosphere() {
  return (
    <mesh scale={1.18}>
      <sphereGeometry args={[R, 64, 64]} />
      <shaderMaterial vertexShader={atmosphereVert} fragmentShader={atmosphereFrag} side={THREE.BackSide} blending={THREE.AdditiveBlending} transparent depthWrite={false} />
    </mesh>
  );
}

function Scene({ regions, selected, onSelect }: { regions: Region[]; selected: string | null; onSelect: (id: string) => void }) {
  const group = useRef<THREE.Group>(null);
  const drag = useRef({ on: false, x: 0, y: 0, vx: 0 });
  const rot = useRef({ y: 0.6, x: 0.25 });

  useEffect(() => {
    if (!selected) return;
    const r = regions.find((g) => g.id === selected);
    if (!r) return;
    const v = toVec(r.lat, r.lng);
    const az = Math.atan2(v.x, v.z);
    let target = -az;
    const cur = rot.current.y;
    target += Math.round((cur - target) / (Math.PI * 2)) * Math.PI * 2;
    rot.current.y = target;
    rot.current.x = (r.lat * Math.PI) / 180 * 0.8;
  }, [selected, regions]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    if (!selected && !drag.current.on) rot.current.y += delta * 0.12;
    g.rotation.y += (rot.current.y - g.rotation.y) * 0.06;
    g.rotation.x += (rot.current.x - g.rotation.x) * 0.06;
  });

  return (
    <>
    <Atmosphere />
    <group
      ref={group}
      onPointerDown={(e) => {
        drag.current = { on: true, x: e.clientX, y: e.clientY, vx: 0 };
      }}
      onPointerUp={() => (drag.current.on = false)}
      onPointerLeave={() => (drag.current.on = false)}
      onPointerMove={(e) => {
        if (!drag.current.on) return;
        rot.current.y += (e.clientX - drag.current.x) * 0.008;
        rot.current.x = THREE.MathUtils.clamp(rot.current.x + (e.clientY - drag.current.y) * 0.006, -1, 1);
        drag.current.x = e.clientX;
        drag.current.y = e.clientY;
      }}
    >
      <mesh>
        <sphereGeometry args={[R * 0.995, 64, 64]} />
        <meshBasicMaterial color="#05061a" />
      </mesh>
      <mesh>
        <sphereGeometry args={[R * 1.002, 36, 18]} />
        <meshBasicMaterial color="#3B4BFF" wireframe transparent opacity={0.18} />
      </mesh>
      <Dots />
      {regions
        .filter((r) => r.id !== "ph")
        .map((r, k) => (
          <Arc key={`arc-${r.id}`} from={regions.find((g) => g.id === "ph") ?? regions[0]} to={r} color={accentHex[r.accent]} delay={k} />
        ))}
      {regions.map((r) => (
        <Pin key={r.id} region={r} active={selected === r.id} onSelect={onSelect} />
      ))}
    </group>
    </>
  );
}

export default function Globe({ regions, selected, onSelect }: { regions: Region[]; selected: string | null; onSelect: (id: string) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full touch-pan-y" aria-hidden="true">
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 2]} camera={{ position: [0, 0, 5.2], fov: 40 }}>
        <Scene regions={regions} selected={selected} onSelect={onSelect} />
      </Canvas>
    </div>
  );
}
