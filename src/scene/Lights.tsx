import { useEffect } from "react";
import { useStore } from "../store";

const LOOK = {
  morning: {
    sky: "#4f6d8f",
    amb: "#dce8ff",
    ambI: 1.0,
    sun: "#ffe4bd",
    sunI: 1.8,
  },
  sunset: {
    sky: "#3d3359",
    amb: "#d9b3c9",
    ambI: 0.8,
    sun: "#ffa45c",
    sunI: 2.2,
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
