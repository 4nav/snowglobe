import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, type Points } from "three";
import { useStore } from "../store";

const CNT = 600;
const R = 2.85;
const FLOOR = -1.5;
const SPEED = 0.5;
const SPREAD = Math.sqrt(R * R - FLOOR * FLOOR);

function spawn(p: Float32Array, i: number, fromTop: boolean) {
  const r = SPREAD * Math.sqrt(Math.random());
  const a = Math.random() * Math.PI * 2;

  const top = Math.sqrt(R * R - r * r);
  p[i] = r * Math.cos(a);
  p[i + 1] = fromTop ? top : FLOOR + Math.random() * (top - FLOOR);
  p[i + 2] = r * Math.sin(a);
}

const dot = document.createElement("canvas");
dot.width = dot.height = 64;
const ctx = dot.getContext("2d")!;

const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
g.addColorStop(0.4, "white");
g.addColorStop(1, "transparent");
ctx.fillStyle = g;

ctx.fillRect(0, 0, 64, 64);
const flake = new CanvasTexture(dot);

export default function Snow() {
  const ref = useRef<Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(3 * CNT);
    for (let i = 0; i < p.length; i += 3) {
      spawn(p, i, false);
    }
    return p;
  }, []);

  const shakes = useStore((s) => s.shakes);
  const energy = useRef(0);
  const vel = useMemo(() => new Float32Array(3 * CNT), []);

  useEffect(() => {
    if (!shakes) return;
    energy.current = 1;
    for (let i = 0; i < vel.length; ++i) {
      vel[i] = (Math.random() - 0.5) * 4;
    }
  }, [shakes, vel]);

  useFrame((_, delta) => {
    const attr = ref.current!.geometry.attributes.position;
    const p = attr.array as Float32Array;
    const dt = Math.min(delta, 0.1);
    const e = (energy.current *= Math.exp(-0.6 * dt));
    const c = Math.cos(4 * e * dt);
    const s = Math.sin(4 * e * dt);

    for (let i = 0; i < p.length; i += 3) {
      const x = p[i];
      const z = p[i + 2];

      p[i] = x * c - z * s + vel[i] * e * dt;
      p[i + 2] = x * s + z * c + vel[i + 2] * e * dt;
      p[i + 1] += (vel[i + 1] * e - SPEED * (1 - e)) * dt;

      if (p[i + 1] < FLOOR) {
        if (e > 0.1) {
          p[i + 1] = FLOOR;
          vel[i + 1] = Math.abs(vel[i + 1]);
        } else {
          spawn(p, i, true);
        }
      }
      const d = Math.hypot(p[i], p[i + 1], p[i + 2]);
      if (d > R) {
        p[i] *= R / d;
        p[i + 1] *= R / d;
        p[i + 2] *= R / d;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={flake}
        color="white"
        size={0.09}
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  );
}
