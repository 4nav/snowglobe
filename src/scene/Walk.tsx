import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { PerspectiveCamera } from "three";
import { useStore } from "../store";

const EYE = -1.2;

export default function Walk() {
  const { camera, gl } = useThree();
  const keys = useRef(new Set<string>());
  const scroll = useRef(0);
  const vy = useRef(0);
  const inside = useStore((s) => s.walking);

  useEffect(() => {
    camera.rotation.order = "YXZ";

    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) return;

      const { walking, setWalking } = useStore.getState();

      if (e.code === "KeyG" || (walking && e.code === "Space")) {
        e.preventDefault();
        (document.activeElement as HTMLElement | null)?.blur();
      }

      if (e.code === "KeyG" && !e.repeat) setWalking(!walking);

      keys.current.add(e.code);
    };

    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const stop = () => keys.current.clear();
    const look = (e: PointerEvent) => {
      if (e.buttons !== 1) return;
      camera.rotation.y += e.movementX * 0.004;
      camera.rotation.x = Math.max(
        -1.2,
        Math.min(0.8, camera.rotation.x + e.movementY * 0.004),
      );
    };

    useEffect(() => {
      const cam = camera as PerspectiveCamera;

      if (inside) cam.position.set(0, EYE, 2.1);
      else cam.position.set(0, 2, 11);

      cam.rotation.set(inside ? 0 : -0.18, 0, 0);
      cam.fov = inside ? 70 : 45;
      cam.near = inside ? 0.02 : 0.1;
      cam.updateProjectionMatrix();

      vy.current = 0;
      scroll.current = 0;
    }, [inside, camera]);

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

  useFrame((_, delta) => {
    const k = keys.current;
    const walking = useStore.getState().walking;
    const speed = walking ? 0.9 : 6;
    const dt = Math.min(delta, 0.1);

    const fw =
      (Number(k.has("KeyS")) - Number(k.has("KeyW"))) * speed * dt +
      -scroll.current * speed * 0.025;

    const side = (Number(k.has("KeyD")) - Number(k.has("KeyA"))) * speed * dt;
    scroll.current *= 0.85;

    const yaw = camera.rotation.y;
    const p = camera.position;

    p.x += Math.sin(yaw) * fw + Math.cos(yaw) * side;
    p.z += Math.cos(yaw) * fw - Math.sin(yaw) * side;

    const d = Math.hypot(p.x, p.z);
    const c = walking ? Math.min(2.4, d) : Math.min(14, Math.max(5, d));

    if (d > 0) {
      p.x *= c / d;
      p.z *= c / d;
    }

    if (walking) {
      if (k.has("Space") && p.y <= EYE) vy.current = 1.6;

      vy.current -= 5 * dt;
      p.y = Math.max(EYE, p.y + vy.current * dt);
    }
  });

  return null;
}
