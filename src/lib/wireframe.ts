/** Tiny wireframe models: vertices [x, y, z] and edges [i, j]. */
export type Model = { vertices: [number, number, number][]; edges: [number, number][] };

export function telescope(): Model {
  const vertices: Model['vertices'] = [];
  const edges: Model['edges'] = [];
  const ring = (z: number, r: number, n = 10) => {
    const start = vertices.length;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      vertices.push([Math.cos(a) * r, Math.sin(a) * r, z]);
    }
    for (let i = 0; i < n; i++) edges.push([start + i, start + ((i + 1) % n)]);
    return start;
  };
  const tube = (z1: number, z2: number, r1: number, r2: number) => {
    const a = ring(z1, r1), b = ring(z2, r2);
    for (let i = 0; i < 10; i += 2) edges.push([a + i, b + i]);
  };
  tube(-1.3, 1.1, 0.32, 0.38); // main tube
  tube(1.1, 1.4, 0.42, 0.42); // dew shield
  tube(-1.6, -1.3, 0.2, 0.2); // eyepiece
  const leg = (x: number, z: number) => {
    const s = vertices.length;
    vertices.push([0, 0.4, 0], [x, 1.8, z]);
    edges.push([s, s + 1]);
  };
  leg(-0.9, -0.7); leg(0.9, -0.7); leg(0, 1);
  return { vertices, edges };
}
