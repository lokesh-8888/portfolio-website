/* Point-cloud shapes. Each returns N positions, colours and a motion kind per point:
   0 still, 1 MRI scan, 2 falling water, 3 sound wave, 4 pulsing signal. */
export type Cloud = { pos: Float32Array; col: Float32Array; kind: Float32Array };
type Put = (x: number, y: number, z: number, hex: string, kind?: number, shade?: number) => void;

const TAU = Math.PI * 2;

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function build(n: number, fill: (put: Put, r: () => number) => void): Cloud {
  const c: Cloud = { pos: new Float32Array(n * 3), col: new Float32Array(n * 3), kind: new Float32Array(n) };
  let i = 0;
  const r = seeded(7);
  const put: Put = (x, y, z, hex, kind = 0, shade = 1) => {
    if (i >= n) return;
    const v = parseInt(hex.slice(1), 16);
    c.pos.set([x, y, z], i * 3);
    c.col.set([((v >> 16) / 255) * shade, (((v >> 8) & 255) / 255) * shade, ((v & 255) / 255) * shade], i * 3);
    c.kind[i++] = kind;
  };
  while (i < n) fill(put, r);
  return c;
}

/** Random direction on the unit sphere */
function dir(r: () => number): [number, number, number] {
  const y = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - y * y);
  return [Math.cos(a) * s, y, Math.sin(a) * s];
}

export function brain(n: number): Cloud {
  return build(n, (put, r) => {
    const part = r();
    if (part < 0.84) {
      // cerebrum, seen from the side: front-back along x, two hemispheres along z
      const [x, y, z] = dir(r);
      const fold = Math.abs(
        Math.sin(9 * x + 2.6 * Math.sin(7 * y + 3 * z)) + Math.sin(8 * y + 2.4 * Math.sin(8 * x - 4 * z))
      );
      if (fold > 0.55 && r() > 0.05) return; // keep points on the ridges so folds read
      const bump = 1 + 0.05 * (0.55 - fold);
      const flat = y < -0.35 ? 0.68 : 1;
      put(x * 1.75 * bump, y * 1.2 * bump * flat + 0.2, (z * 1.05 + Math.sign(z) * 0.07) * bump,
        x > 0.2 ? "#8b7bff" : y > 0.35 ? "#5ad7ff" : "#4f8dff", 1, 0.65 + r() * 0.55);
    } else if (part < 0.95) {
      const [x, y, z] = dir(r);
      if (Math.abs(Math.sin(26 * y + 3 * x)) > 0.5) return;
      put(x * 0.65 - 0.95, y * 0.42 - 0.82, z * 0.75, "#c77dff", 1);
    } else {
      const a = r() * TAU, t = r();
      put(-0.25 - t * 0.35 + Math.cos(a) * 0.17, -0.7 - t * 0.95, Math.sin(a) * 0.17, "#7ad7ff", 1);
    }
  });
}

/** Same brain with a marked region, to illustrate detection */
export function lesion(n: number): Cloud {
  const c = brain(n);
  for (let i = 0; i < n; i++) {
    const [x, y, z] = c.pos.subarray(i * 3, i * 3 + 3);
    if (Math.hypot(x - 0.55, y - 0.45, z - 0.8) < 0.55) c.col.set([1, 0.36, 0.45], i * 3);
    else for (let k = 0; k < 3; k++) c.col[i * 3 + k] *= 0.6;
  }
  return c;
}

export function car(n: number): Cloud {
  const body: [number, number][] = [
    [-2.1, -0.45], [-2.15, 0.05], [-1.85, 0.25], [-1.25, 0.32], [-0.75, 0.88], [0.55, 0.92],
    [1.2, 0.38], [1.95, 0.2], [2.15, -0.05], [2.1, -0.45],
  ];
  const windows: [number, number][] = [[-0.98, 0.34], [-0.64, 0.76], [0.46, 0.8], [0.96, 0.36]];
  const along = (pts: [number, number][], t: number): [number, number] => {
    const lens = pts.map((p, i) => Math.hypot(pts[(i + 1) % pts.length][0] - p[0], pts[(i + 1) % pts.length][1] - p[1]));
    let d = t * lens.reduce((a, b) => a + b, 0), i = 0;
    while (d > lens[i]) d -= lens[i++];
    const a = pts[i], b = pts[(i + 1) % pts.length], k = d / lens[i];
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  };
  return build(n, (put, r) => {
    const p = r(), side = r() < 0.5 ? -0.85 : 0.85;
    const jitter = () => (r() - 0.5) * 0.03;
    if (r() < 0.16) {
      // sparse paintwork on both flanks, clear of the wheel arches
      const x = r() * 4.1 - 2.05, y = r() * 0.68 - 0.45;
      const top = x < -1.25 ? 0.2 : x > 1.2 ? 0.2 : 0.34;
      if (y < top && Math.hypot(Math.abs(x) - 1.3, y + 0.48) > 0.52) put(x, y, side, "#2f8dff", 0, 0.65);
    } else if (p < 0.3) {
      const [x, y] = along(body, r());
      put(x + jitter(), y + jitter(), side, "#4fe3ff");
    } else if (p < 0.42) {
      const [x, y] = along(body, r());
      put(x, y, (r() - 0.5) * 1.7, "#2f7dff", 0, 0.7);
    } else if (p < 0.5) {
      const [x, y] = along(windows, r());
      put(x, y, side, "#d6f6ff");
    } else if (p < 0.72) {
      const a = r() * TAU, rad = r() < 0.6 ? 0.42 : 0.22;
      const wx = r() < 0.5 ? -1.3 : 1.3;
      put(wx + Math.cos(a) * rad, -0.48 + Math.sin(a) * rad, side * 1.04 + jitter(), rad > 0.3 ? "#ffffff" : "#7aa2ff");
    } else if (p < 0.92) {
      put((r() - 0.5) * 5, r() * 3.2 - 0.9, (r() - 0.5) * 2.4, "#63c8ff", 2, 0.5 + r() * 0.4);
    } else {
      const a = r() * TAU, d = Math.sqrt(r());
      put(Math.cos(a) * d * 2.7, -0.95, Math.sin(a) * d * 1.4, "#2457b8", 0, 0.8);
    }
  });
}

export function network(n: number): Cloud {
  const r0 = seeded(31);
  const nodes = Array.from({ length: 34 }, () => {
    const [x, y, z] = dir(r0);
    const s = 0.55 + r0() * 0.5;
    return [x * 2.2 * s, y * 1.55 * s, z * 1.5 * s];
  });
  const edges: [number[], number[]][] = [];
  nodes.forEach((a, i) =>
    nodes
      .map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j])
      .sort((u, v) => u[0] - v[0])
      .slice(1, 4)
      .forEach(([, j]) => j > i && edges.push([a, nodes[j]]))
  );
  return build(n, (put, r) => {
    if (r() < 0.55) {
      const k = Math.floor(r() * nodes.length), [x, y, z] = dir(r), s = k % 6 === 0 ? 0.2 : 0.1;
      put(nodes[k][0] + x * s, nodes[k][1] + y * s, nodes[k][2] + z * s, k % 6 === 0 ? "#ffd1ec" : "#ff4fa3", 4);
    } else {
      const [a, b] = edges[Math.floor(r() * edges.length)], t = r();
      put(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, "#a45cff", 4, 0.75);
    }
  });
}

export function stack(n: number): Cloud {
  return build(n, (put, r) => {
    // three thick discs with clear air between them
    const level = Math.floor(r() * 3), y = -1.5 + level * 1.15, H = 0.68, R = 1.45, a = r() * TAU, p = r();
    const hex = ["#ff8a3d", "#ffb13d", "#ffd166"][level];
    if (p < 0.25) put(Math.cos(a) * R, y + (r() < 0.5 ? 0 : H), Math.sin(a) * R, "#fff0c2");
    else if (p < 0.65) put(Math.cos(a) * R, y + r() * H, Math.sin(a) * R, hex, 0, 0.7);
    else if (p < 0.94) {
      const d = Math.sqrt(r()) * R;
      put(Math.cos(a) * d, y + H, Math.sin(a) * d, hex, 0, 0.75);
    } else {
      const light = Math.floor(r() * 3) * 0.28 - 0.5, b = r() * TAU, d = Math.sqrt(r()) * 0.07;
      put(light + Math.cos(b) * d, y + H / 2 + Math.sin(b) * d, R + 0.04, "#ffffff", 4);
    }
  });
}

export function wave(n: number): Cloud {
  const cols = 150, rows = Math.ceil(n / cols);
  let i = 0;
  return build(n, (put) => {
    const u = (i % cols) / (cols - 1), v = Math.floor(i / cols) / (rows - 1);
    i++;
    put((u - 0.5) * 5.2, -0.4, (v - 0.5) * 3, u < 0.5 ? "#2df0a8" : "#35d6ff", 3, 0.55 + v * 0.55);
  });
}

export function knot(n: number): Cloud {
  return build(n, (put, r) => {
    const t = r() * TAU, q = 2 + Math.cos(3 * t), [x, y, z] = dir(r), s = 0.17 * Math.sqrt(r());
    put(q * Math.cos(2 * t) * 0.66 + x * s, q * Math.sin(2 * t) * 0.66 + y * s, Math.sin(3 * t) * 0.75 + z * s,
      ["#8b7bff", "#5ad7ff", "#ff6fb5", "#ffd166"][Math.floor((t / TAU) * 4) % 4]);
  });
}

export function word(n: number, text: string, font: string): Cloud {
  const cv = document.createElement("canvas");
  cv.width = 800;
  cv.height = 220;
  const g = cv.getContext("2d")!;
  g.font = `800 150px ${font}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#fff";
  g.fillText(text, 400, 110, 780);
  const data = g.getImageData(0, 0, 800, 220).data;
  const px: [number, number][] = [];
  for (let y = 0; y < 220; y += 2)
    for (let x = 0; x < 800; x += 2) if (data[(y * 800 + x) * 4 + 3] > 128) px.push([x, y]);
  return build(n, (put, r) => {
    const [x, y] = px.length ? px[Math.floor(r() * px.length)] : [400, 110];
    put((x - 400) / 150, (110 - y) / 150, (r() - 0.5) * 0.22,
      x < 300 ? "#5ad7ff" : x < 500 ? "#a78bff" : "#ff6fb5");
  });
}
