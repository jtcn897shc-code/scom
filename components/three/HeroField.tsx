"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vert = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const frag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec3 uC[5];
uniform float uPixel;
uniform float uDark;
uniform float uSpeed;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return v;
}
vec3 pal(float t) {
  t = fract(t) * 5.0;
  float i = floor(t), f = smoothstep(0.44, 0.56, fract(t));
  vec3 a = uC[0], b = uC[1];
  if (i < 1.0) { a = uC[0]; b = uC[1]; }
  else if (i < 2.0) { a = uC[1]; b = uC[2]; }
  else if (i < 3.0) { a = uC[2]; b = uC[3]; }
  else if (i < 4.0) { a = uC[3]; b = uC[4]; }
  else { a = uC[4]; b = uC[0]; }
  return mix(a, b, f);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  if (uPixel > 0.0) p = (floor(p * uPixel) + 0.5) / uPixel;
  float t = uTime * uSpeed;
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float md = exp(-3.0 * length(p - m));
  vec2 q = vec2(fbm(p * 1.4 + t * 0.06), fbm(p * 1.4 - t * 0.05 + 4.2));
  vec2 r = vec2(fbm(p * 1.8 + 2.0 * q + vec2(1.7, 9.2) + t * 0.08), fbm(p * 1.8 + 2.0 * q + vec2(8.3, 2.8) - t * 0.07));
  float n = fbm(p * 1.2 + 2.4 * r + md * 0.8);
  vec3 col = pal(n * 1.6 + t * 0.03 + r.x * 0.6);
  float mask = smoothstep(uDark, uDark + 0.06, fbm(p * 0.9 + r * 1.5 + t * 0.04) + md * 0.25);
  col = mix(vec3(0.008), col, mask);
  float g = hash(gl_FragCoord.xy + fract(uTime) * 100.0);
  col += (g - 0.5) * 0.07;
  col *= 1.0 - 0.35 * pow(length(uv - 0.5) * 1.3, 2.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

function Field({ colors, pixel, dark, speed }: { colors: string[]; pixel: number; dark: number; speed: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { size, gl } = useThree();
  const mouse = useRef(new THREE.Vector2(0.5, 0.5));
  const target = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uC: { value: colors.map((c) => new THREE.Color(c)) },
      uPixel: { value: pixel },
      uDark: { value: dark },
      uSpeed: { value: speed },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    const el = gl.domElement;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.current.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [gl]);

  useFrame((state, delta) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTime.value += Math.min(delta, 0.05);
    const dpr = state.gl.getPixelRatio();
    u.uRes.value.set(size.width * dpr, size.height * dpr);
    mouse.current.lerp(target.current, 0.05);
    u.uMouse.value.copy(mouse.current);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} depthWrite={false} depthTest={false} />
    </mesh>
  );
}

export type HeroFieldProps = {
  colors?: string[];
  /** Pixel grid density (0 = smooth). Echoes the brand checkerboard. */
  pixel?: number;
  /** Higher = more black. */
  dark?: number;
  speed?: number;
  className?: string;
};

export default function HeroField({
  colors = ["#70FF00", "#F00BFC", "#EE4714", "#F7EB00", "#3B4BFF"],
  pixel = 0,
  dark = 0.42,
  speed = 1,
  className = "",
}: HeroFieldProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Rendered client-only (see Lazy.tsx), so window is available here.
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={`absolute inset-0 ${className}`} aria-hidden="true">
      <Canvas
        frameloop={reduced ? "demand" : visible ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
        orthographic
        camera={{ position: [0, 0, 1] }}
      >
        <Field colors={colors} pixel={pixel} dark={dark} speed={speed} />
      </Canvas>
    </div>
  );
}
