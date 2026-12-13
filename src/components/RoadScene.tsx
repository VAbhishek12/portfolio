import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

/** Hero visual: a moving 3D road, drawn the way a machine might see it. */
const W = 480;
const H = 560;
const HORIZON = 210;
const FOCAL = 430;
const CAM = 2.1; // camera height above the road

type Thing = { x: number; z: number; w: number; h: number; d: number; label: string; color: string };

const things: Thing[] = [
  { x: 1.6, z: 6, w: 1.7, h: 1.4, d: 3, label: "Car", color: "167,139,250" },
  { x: -1.7, z: 13, w: 1.4, h: 0.1, d: 1.8, label: "Pothole", color: "255,138,76" },
  { x: -3.9, z: 21, w: 0.9, h: 2.8, d: 0.2, label: "Road sign", color: "94,234,212" },
  { x: -1.6, z: 29, w: 2.3, h: 2.6, d: 5, label: "Truck", color: "122,162,255" },
];

const FAR = 32;

function project(x: number, y: number, z: number): [number, number] {
  return [W / 2 + (x * FOCAL) / z, HORIZON + ((CAM - y) * FOCAL) / z];
}

/** A line with an optional soft halo. Two strokes are far cheaper than canvas shadows. */
function line(c: CanvasRenderingContext2D, a: [number, number], b: [number, number], glow?: string) {
  c.beginPath();
  c.moveTo(...a);
  c.lineTo(...b);
  if (glow) {
    const width = c.lineWidth;
    const style = c.strokeStyle;
    c.strokeStyle = glow;
    c.lineWidth = width + 7;
    c.stroke();
    c.strokeStyle = style;
    c.lineWidth = width;
  }
  c.stroke();
}

function draw(c: CanvasRenderingContext2D, t: number) {
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#05060f");
  sky.addColorStop(HORIZON / H, "#1a1440");
  sky.addColorStop(HORIZON / H + 0.01, "#0b0b18");
  sky.addColorStop(1, "#06060c");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  const glow = c.createRadialGradient(W / 2, HORIZON, 0, W / 2, HORIZON, 240);
  glow.addColorStop(0, "rgba(255,138,76,0.55)");
  glow.addColorStop(0.35, "rgba(160,90,220,0.22)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = glow;
  c.fillRect(0, 0, W, H);

  // ground grid rushing towards the viewer
  c.lineWidth = 1;
  const shift = (t * 9) % 4;
  for (let z = 4 - shift; z < FAR + 20; z += 4) {
    if (z < 1.6) continue;
    c.strokeStyle = `rgba(122,162,255,${Math.max(0, 0.28 - z / 260)})`;
    line(c, project(-30, 0, z), project(30, 0, z));
  }
  c.strokeStyle = "rgba(122,162,255,0.14)";
  for (let x = -24; x <= 24; x += 4) line(c, project(x, 0, 2), project(x, 0, 90));

  // road edges with a soft glow
  c.strokeStyle = "#5eead4";
  c.lineWidth = 2.5;
  line(c, project(-3.4, 0, 1.8), project(-3.4, 0, 90), "rgba(94,234,212,0.18)");
  line(c, project(3.4, 0, 1.8), project(3.4, 0, 90), "rgba(94,234,212,0.18)");

  // centre dashes
  c.strokeStyle = "#ffd166";
  for (let z = 6 - ((t * 9) % 6); z < 70; z += 6) {
    if (z < 2) continue;
    c.lineWidth = Math.min(7, 40 / z);
    line(c, project(0, 0, z), project(0, 0, z + 2.6), "rgba(255,209,102,0.2)");
  }

  // detected objects, far to near
  const moving = things
    .map((o) => ({ ...o, z: 6 + ((((o.z - t * 3.2) % FAR) + FAR) % FAR) }))
    .sort((a, b) => b.z - a.z);

  for (const o of moving) {
    const fade = Math.max(0, Math.min(1, (FAR + 6 - o.z) / 8, (o.z - 6) / 2));
    const corners = [
      [-1, 0, -1], [1, 0, -1], [1, 1, -1], [-1, 1, -1],
      [-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1],
    ].map(([sx, sy, sz]) => project(o.x + (sx * o.w) / 2, sy * o.h, o.z + (sz * o.d) / 2));

    c.fillStyle = `rgba(${o.color},${0.14 * fade})`;
    c.beginPath();
    c.moveTo(...corners[0]);
    for (const k of [1, 2, 3]) c.lineTo(...corners[k]);
    c.closePath();
    c.fill();

    c.strokeStyle = `rgba(${o.color},${0.95 * fade})`;
    c.lineWidth = 1.6;
    for (const [a, b] of [
      [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7],
    ]) line(c, corners[a], corners[b], `rgba(${o.color},${0.18 * fade})`);

    if (o.z < 30) {
      const top = Math.min(...corners.map((p) => p[1]));
      const left = Math.min(...corners.map((p) => p[0]));
      c.font = "600 13px Inter, system-ui, sans-serif";
      const width = c.measureText(o.label).width + 18;
      const x = Math.max(8, Math.min(W - width - 8, left));
      c.fillStyle = `rgba(${o.color},${fade})`;
      c.beginPath();
      c.roundRect(x, top - 28, width, 22, 6);
      c.fill();
      c.fillStyle = `rgba(8,8,16,${fade})`;
      c.fillText(o.label, x + 9, top - 12.5);
    }
  }
  // sweeping scan light
  const y = HORIZON + ((t * 130) % (H - HORIZON));
  const scan = c.createLinearGradient(0, y - 60, 0, y);
  scan.addColorStop(0, "rgba(94,234,212,0)");
  scan.addColorStop(1, "rgba(94,234,212,0.16)");
  c.fillStyle = scan;
  c.fillRect(0, y - 60, W, 60);
}

export default function RoadScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;
    const ratio = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    c.scale(ratio, ratio);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(c, 1);
      return;
    }
    let frame = 0;
    let last = 0;
    let visible = true;
    const watcher = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    watcher.observe(canvas);
    // about 30 frames a second, and only while the picture is on screen
    const loop = (ms: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || ms - last < 32) return;
      last = ms;
      draw(c, ms / 1000);
    };
    draw(c, 1);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
    };
  }, []);

  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-[2rem] border border-line shadow-2xl"
    >
      <canvas
        ref={ref}
        className="block aspect-[6/7] w-full"
        role="img"
        aria-label="Animation of a road where a car, a pothole, a road sign and a truck are marked"
      />
      <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/45 px-5 py-3 text-white backdrop-blur-md">
        <span className="flex items-center gap-2 text-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#5eead4]" />
          Watching the road
        </span>
        <span className="display text-base">See. Think. Check.</span>
      </figcaption>
    </motion.figure>
  );
}
