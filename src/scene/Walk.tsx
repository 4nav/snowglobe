import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

export default function Walk() {
  const { camera, gl } = useThree();
  const keys = useRef(new Set<string>());
  const scroll = useRef(0);

  useEffect(() => {
    camera.rotation.order = "YXZ";
    camera.rotation.set(-0.18, 0, 0);

    const down = (e: KeyboardEvent) => {
      if (!e.ctrlKey && !e.metaKey) keys.current.add(e.code);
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
    const dt = Math.min(delta, 0.1);

    const fw =
      (Number(k.has("KeyS")) - Number(k.has("KeyW"))) * 6 * dt +
      -scroll.current * 0.15;
    const side = (Number(k.has("KeyD")) - Number(k.has("KeyA"))) * 6 * dt;
    scroll.current *= 0.85;

    const yaw = camera.rotation.y;
    const p = camera.position;

    p.x += Math.sin(yaw) * fw + Math.cos(yaw) * side;
    p.z += Math.cos(yaw) * fw - Math.sin(yaw) * side;

    const d = Math.hypot(p.x, p.z);
    const c = Math.min(14, Math.max(5, d));

    p.x *= c / d;
    p.z *= c / d;
  });

  return null;
}
