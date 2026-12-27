import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { PerspectiveCamera } from "three";
import { useStore } from "../store";
import { isTrapped, useGame } from "../game";
import { seat } from "./Train";
import { ROOM_EYE, ROOM_START } from "./Finale";

const EYE = -1.2;

const RADIUS: Record<string, number> = {
  "tree-snow-a": 0.5,
  "tree-snow-b": 0.5,
  "tree-decorated-snow": 0.5,
  "snowman-hat": 0.4,
  bench: 0.45,
  lantern: 0.25,
};
const BODY = 0.1;

function collide(p: { x: number; z: number }, storm: boolean) {
  for (const o of useStore.getState().objects) {
    const dx = p.x - o.position[0];
    const dz = p.z - o.position[2];

    if (o.type === "cabin") {
      const half = 0.65 * o.scale;
      const cos = Math.cos(o.rotation);
      const sin = Math.sin(o.rotation);

      const x = dx * cos - dz * sin;
      const z = dx * sin + dz * cos;

      const nx = Math.max(-half, Math.min(half, x));
      const nz = Math.max(-half, Math.min(half, z));

      if (Math.hypot(x - nx, z - nz) < BODY) return true;
      continue;
    }
    if (storm) continue;
    const r = (RADIUS[o.type] ?? 0.35) * o.scale + BODY;

    if (Math.hypot(dx, dz) < r) return true;
  }
  return false;
}
export default function Walk() {
  const { camera, gl } = useThree();
  const keys = useRef(new Set<string>());
  const scroll = useRef(0);
  const vy = useRef(0);
  const inside = useStore((s) => s.walking);
  const lift = useRef(0);
  const escaping = useGame((s) => s.escaping);

  useEffect(() => {
    const cam = camera as PerspectiveCamera;

    if (!inside && useGame.getState().escaping) {
      useGame.getState().quit();
    }

    if (inside && escaping) cam.position.set(...ROOM_START);
    else if (inside) cam.position.set(0, EYE, 2.1);
    else cam.position.set(0, 2, 11);

    cam.rotation.set(inside ? 0 : -0.18, escaping ? 0.54 : 0, 0);
    cam.fov = inside ? 70 : 45;
    cam.near = inside ? 0.02 : 0.1;
    cam.updateProjectionMatrix();

    vy.current = 0;
    lift.current = 0;
    scroll.current = 0;
    useGame.setState({ riding: false });
  }, [inside, escaping, camera]);

  useEffect(() => {
    camera.rotation.order = "YXZ";

    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) return;

      const { walking, setWalking } = useStore.getState();

      if (e.code === "KeyG" || (walking && e.code === "Space")) {
        e.preventDefault();
        (document.activeElement as HTMLElement | null)?.blur();
      }

      if (e.code === "KeyG" && !e.repeat && !(walking && isTrapped()))
        setWalking(!walking);

      if (e.code === "KeyE" && !e.repeat && walking) {
        const { riding } = useGame.getState();
        const near = camera.position.distanceTo(seat) < 0.8;

        useGame.setState({ riding: !riding && near });
      }

      keys.current.add(e.code);
    };

    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const stop = () => keys.current.clear();
    const look = (e: PointerEvent) => {
      if (e.buttons !== 1) return;
      camera.rotation.y += e.movementX * 0.004;
      camera.rotation.x = Math.max(
        -1.2,
        Math.min(0.8, camera.rotation.x - e.movementY * 0.004),
      );
    };

    const wheel = (e: WheelEvent) => (scroll.current -= e.deltaY * 0.01);

    const el = gl.domElement;
    el.style.touchAction = "none";
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", stop);
    el.addEventListener("pointermove", look);
    el.addEventListener("wheel", wheel);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", stop);
      el.removeEventListener("pointermove", look);
      el.removeEventListener("wheel", wheel);
    };
  }, [camera, gl]);

  useFrame(({ clock }, delta) => {
    const k = keys.current;
    const walking = useStore.getState().walking;
    const out = useGame.getState().escaping;
    const speed = out ? 2.5 : walking ? 0.9 : 6;
    const dt = Math.min(delta, 0.1);
    if (walking && useGame.getState().riding) {
      camera.position.set(seat.x, EYE + 0.4, seat.z);
      return;
    }

    const fw =
      (Number(k.has("KeyS")) - Number(k.has("KeyW"))) * speed * dt +
      -scroll.current * speed * 0.025;

    const side = (Number(k.has("KeyD")) - Number(k.has("KeyA"))) * speed * dt;
    scroll.current *= 0.85;

    const yaw = camera.rotation.y;
    const p = camera.position;
    const oldX = p.x;
    const oldZ = p.z;

    p.x += Math.sin(yaw) * fw + Math.cos(yaw) * side;
    p.z += Math.cos(yaw) * fw - Math.sin(yaw) * side;

    if (out) {
      if (k.has("Space") && p.y <= ROOM_EYE) vy.current = 1.6;

      vy.current -= 5 * dt;
      p.y = Math.max(ROOM_EYE, p.y + vy.current * dt);

      const r = Math.hypot(p.x, p.z);
      const c = Math.min(19, Math.max(1.8, r)) / (r || 1);

      p.x *= c;
      p.z *= c;
      camera.rotation.z = 0;

      return;
    }

    const storm = walking && useStore.getState().weather === "blizzard";
    lift.current += ((storm ? 1 : 0) - lift.current) * Math.min(1, dt * 0.5);

    if (storm) {
      const a = 1.8 * lift.current * dt;
      const { x, z } = p;
      p.x = x * Math.cos(a) - z * Math.sin(a);
      p.z = x * Math.sin(a) + z * Math.cos(a);
    }

    if (walking && p.y < EYE + 0.5) {
      const targetX = p.x;
      const targetZ = p.z;

      p.x = oldX;
      p.z = oldZ;

      if (!collide({ x: targetX, z: p.z }, storm)) {
        p.x = targetX;
      }
      if (!collide({ x: p.x, z: targetZ }, storm)) {
        p.z = targetZ;
      }
    }

    const d = Math.hypot(p.x, p.z);
    const c = walking ? Math.min(2.4, d) : Math.min(14, Math.max(5, d));

    if (d > 0) {
      p.x *= c / d;
      p.z *= c / d;
    }

    const t = clock.elapsedTime;
    camera.rotation.z = storm ? Math.sin(3 * t) * 0.08 * lift.current : 0;

    if (storm) {
      const target = EYE + (0.9 + Math.sin(t * 2) * 0.15) * lift.current ** 2;
      p.y += (target - p.y) * Math.min(1, dt * 3);
      vy.current = 0;
    } else if (walking) {
      if (k.has("Space") && p.y <= EYE) vy.current = 1.6;

      vy.current -= 5 * dt;
      p.y = Math.max(EYE, p.y + vy.current * dt);

      if (p.y === EYE) vy.current = 0;
    }
  });
  return null;
}
