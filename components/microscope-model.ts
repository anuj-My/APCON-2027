// A small orthographic model. Faces are created once and projected on demand.
type Point = [number, number, number];
type Face = { points: Point[]; fill: string };
const faces: Face[] = [];

function polygon(points: Point[], colour: number) {
  const [a, b, c] = points;
  const u = b.map((v, i) => v - a[i]);
  const v = c.map((n, i) => n - a[i]);
  const nx = u[1] * v[2] - u[2] * v[1];
  const ny = u[2] * v[0] - u[0] * v[2];
  const nz = u[0] * v[1] - u[1] * v[0];
  const light = .86 + .29 * (-.45 * nx + .8 * ny + .4 * nz) / (Math.hypot(nx, ny, nz) || 1);
  const rgb = [16, 8, 0].map(shift => Math.min(255, Math.round(((colour >> shift) & 255) * light)));
  faces.push({ points, fill: `rgb(${rgb.join(",")})` });
}

// Extrude a side profile to give the stand, foot and specimen stage thickness.
function solid(profile: number[][], depth: number, colour: number) {
  const front = profile.map(([x, y]): Point => [x, y, depth / 2]);
  const back = front.map(([x, y, z]): Point => [x, y, -z]);
  polygon(front, colour);
  polygon([...back].reverse(), colour);
  front.forEach((p, i) => {
    const j = (i + 1) % front.length;
    polygon([p, back[i], back[j], front[j]], colour);
  });
}

// Optical parts lie in the XY plane. Use a circular section normal to their axis.
function tube(x: number, y: number, endX: number, endY: number, radius: number, colour: number, offsetZ = 0) {
  const length = Math.hypot(endX - x, endY - y);
  const ring = (cx: number, cy: number) => Array.from({ length: 18 }, (_, i): Point => {
    const t = i * Math.PI / 9;
    return [cx + (endY - y) / length * radius * Math.cos(t),
      cy - (endX - x) / length * radius * Math.cos(t), offsetZ + radius * Math.sin(t)];
  });
  const start = ring(x, y), end = ring(endX, endY);
  start.forEach((p, i) => {
    const j = (i + 1) % start.length;
    polygon([p, end[i], end[j], start[j]], colour);
  });
  polygon(start, colour);
  polygon([...end].reverse(), colour);
}

const enamel = 0x416071, brass = 0xd6af68, metal = 0xb5c0c1, charcoal = 0x253b47;
solid([[-.97, 0], [.95, 0], [.82, .18], [.54, .28], [-.77, .28]], 1.03, enamel);
solid([[-.56, .26], [-.12, .26], [-.47, 1.25], [-.43, 1.91], [-.71, 1.99], [-.83, 1.24]], .42, enamel);
solid([[-.7, 1.87], [.18, 1.91], [.18, 2.23], [-.57, 2.19]], .4, enamel);
solid([[-.6, .98], [.84, .98], [.84, 1.08], [-.6, 1.08]], .91, charcoal);
solid([[.10, 1.08], [.63, 1.08], [.63, 1.11], [.10, 1.11]], .28, 0xa1ccca);
tube(.31, .29, .31, .48, .27, brass);
tube(.31, .48, .31, .58, .18, metal);
tube(.28, 1.85, -.12, 2.73, .19, enamel);
tube(-.11, 2.70, -.21, 2.92, .145, brass);
tube(-.2, 2.9, -.28, 3.08, .17, charcoal);
tube(.27, 1.86, .3, 1.74, .245, brass);
tube(.33, 1.76, .38, 1.38, .082, metal);
tube(.46, 1.8, .64, 1.55, .069, charcoal);
// Focus wheels sit on opposite sides of the arm.
for (const z of [-.25, .25]) {
  const disk = Array.from({length: 24}, (_, i) => {
    const t = i * Math.PI / 12;
    return [-.52 + .2 * Math.cos(t), 1.97 + .2 * Math.sin(t)];
  });
  const before = faces.length;
  solid(disk, .16, brass);
  for (const face of faces.slice(before)) {
    face.points = face.points.map(([x,y,depth]) => [x,y,depth + z]);
  }
}

export function microscopeView(angle: number) {
  const yaw = angle * Math.PI / 180;
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  return faces.map(({ points, fill }, id) => {
    let depth = 0;
    const outline = points.map(([x, y, z]) => {
      const horizontal = x * cos + z * sin;
      const forward = z * cos - x * sin;
      depth += .957 * forward + .29 * y;
      return `${(180 + horizontal * 88).toFixed(1)},${(300 - (.957 * y - .29 * forward) * 88).toFixed(1)}`;
    });
    return { id, fill, points: outline.join(" "), depth: depth / points.length };
  }).sort((a, b) => a.depth - b.depth);
}
