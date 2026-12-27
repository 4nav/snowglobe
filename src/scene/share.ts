import type { VillageObject } from "../store";

export function toLink(objects: VillageObject[]) {
  const data = objects.map((o) => [
    o.type,
    ...o.position.map((n) => +n.toFixed(2)),
    +o.rotation.toFixed(2),
    +o.scale.toFixed(2),
  ]);

  return `${location.origin}${location.pathname}#v=${btoa(JSON.stringify(data))}`;
}

export function fromLink(): VillageObject[] | null {
  try {
    if (!location.hash.startsWith("#v=")) return null;

    const data = JSON.parse(atob(location.hash.slice(3))) as unknown[][];

    if (data.length > 80) return null;

    return data.map(([type, x, y, z, rotation, scale], i) => {
      const ok =
        typeof type === "string" &&
        /^(cabin|tree|snowman|lantern|bench|present)[a-z-]*$/.test(type) &&
        [x, y, z, rotation, scale].every(Number.isFinite);

      if (!ok) throw new Error("bad link");

      return {
        id: `shared-${i}`,
        type,
        position: [x, y, z] as [number, number, number],
        rotation: rotation as number,
        scale: scale as number,
      };
    });
  } catch {
    return null;
  }
}
