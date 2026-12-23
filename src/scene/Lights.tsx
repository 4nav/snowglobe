import { useEffect } from "react";
import { useStore } from "../store";

const LOOK = {
  morning: {
    sky: "#a9c4e0",
    amb: "#dce8ff",
    ambI: 1.2,
    sun: "#fff1d6",
    sunI: 1.8,
  },
  afternoon: {
    sky: "#7fabd9",
    amb: "#ffffff",
    ambI: 1.4,
    sun: "#ffffff",
    sunI: 2.2,
  },
  sunset: {
    sky: "#7a4a5e",
    amb: "#c99ab5",
    ambI: 0.8,
    sun: "#ff9a55",
    sunI: 2,
  },
  night: {
    sky: "#171c2b",
    amb: "#8f9bff",
    ambI: 0.5,
    sun: "#aebcff",
    sunI: 0.7,
  },
};

export default function Lights() {
  const look = LOOK[useStore((s) => s.time)];

  useEffect(() => {
    document.body.style.background = look.sky;
  }, [look]);

  return (
    <>
      <ambientLight color={look.amb} intensity={look.ambI} />
      <directionalLight
        position={[4, 6, 3]}
        color={look.sun}
        intensity={look.sunI}
      />
    </>
  );
}
