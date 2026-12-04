import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Plus, Minus, RotateCcw, MapPin } from 'lucide-react';

export interface GlobePin {
  id: string;
  lat: number;
  lon: number;
  label: string;
  isDefault?: boolean;
  createdAt: number;
}

interface GlobeStudyProps {
  phrase?: string;
  className?: string;
}

/**
 * Compact inline 96x48 equirectangular Earth land mask (~4.6KB).
 * '#' = land, '.' = ocean. Columns span -180..+180 deg lon, rows +90..-90 deg lat.
 */
const WORLD_MASK_ROWS = [
  '................................................................................................',
  '................................................................................................',
  '..................#..####..###......######......................................................',
  '...............####.#####.#####....########.....................................................',
  '.....######...##################...#######...............###....########..################......',
  '...########..####################..######......##.......#####..###########################......',
  '..#########..####################...#####..............#######.############################.....',
  '..#########..###################....####..............#####################################.....',
  '.....#####...##################.......................####################################......',
  '.............#################...............###......###################################.......',
  '.............#################..............####.....###################################........',
  '..............###############...............###......##################################.........',
  '..............##############.........................#################################..........',
  '...............############.........................#################################...........',
  '................##########.........................#######..########################............',
  '.................########..........................#####....#######################.............',
  '..................######...........................######....#####################..............',
  '...................####.............................#######..####################...............',
  '...................###.#............................#########..#################................',
  '....................##............................############..###############.................',
  '.....................##..........................###############.#############..................',
  '......................###.......................################..###########...................',
  '.......................###..###.................#################..#########....................',
  '.........................########...............##################..######......................',
  '..........................########...............################...#####.......................',
  '..........................#########...............##############.....##.#.......................',
  '...........................##########.............#############........##.......................',
  '...........................###########.............###########.........###.##...................',
  '............................##########.............#########.............#####..................',
  '............................#########...............########...............#####................',
  '.............................#######.................######..#..............#####...............',
  '.............................######..................######..#..............#####...............',
  '..............................#####...................#####.................####................',
  '..............................####.....................###..................................#...',
  '..............................###..........................................................#....',
  '..............................##................................................................',
  '..............................##................................................................',
  '..............................#.................................................................',
  '................................................................................................',
  '................................................................................................',
  '................................................................................................',
  '................................................................................................',
  '.............##########..........................................#################..............',
  '.......#########################.........................#############################..........',
  '....###############################...................###################################.......',
  '..############################################################################################..',
  '.##############################################################################################.',
  '################################################################################################',
];

const MASK_W = 96;
const MASK_H = 48;

const DEFAULT_PINS: GlobePin[] = [
  { id: 'us-east', lat: 40.7, lon: -74.0, label: 'North America', isDefault: true, createdAt: 0 },
  { id: 'uk-lon', lat: 51.5, lon: -0.1, label: 'United Kingdom', isDefault: true, createdAt: 0 },
  { id: 'ng-lag', lat: 6.5, lon: 3.4, label: 'West Africa', isDefault: true, createdAt: 0 },
  { id: 'au-syd', lat: -33.8, lon: 151.2, label: 'Asia-Pacific', isDefault: true, createdAt: 0 },
];

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  isLand: boolean;
  charIndex: number;
}

function sampleLand(latDeg: number, lonDeg: number): boolean {
  const u = ((lonDeg + 180) / 360) * MASK_W;
  const v = ((90 - latDeg) / 180) * MASK_H;
  const col = ((Math.floor(u) % MASK_W) + MASK_W) % MASK_W;
  const row = Math.max(0, Math.min(MASK_H - 1, Math.floor(v)));
  return WORLD_MASK_ROWS[row]?.[col] === '#';
}

function latLonToVec(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  return [
    cosLat * Math.sin(lon),
    -Math.sin(lat),
    cosLat * Math.cos(lon),
  ];
}

function vecToLatLon(x: number, y: number, z: number): { lat: number; lon: number } {
  const lat = -(Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
  const lon = (Math.atan2(x, z) * 180) / Math.PI;
  return { lat, lon };
}

function rotatePoint(
  px: number,
  py: number,
  pz: number,
  yaw: number,
  pitch: number
): [number, number, number] {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = px * cy + pz * sy;
  const z1 = -px * sy + pz * cy;

  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y2 = py * cp - z1 * sp;
  const z2 = py * sp + z1 * cp;

  return [x1, y2, z2];
}

function inverseRotatePoint(
  rx: number,
  ry: number,
  rz: number,
  yaw: number,
  pitch: number
): [number, number, number] {
  const cp = Math.cos(-pitch);
  const sp = Math.sin(-pitch);
  const y1 = ry * cp - rz * sp;
  const z1 = ry * sp + rz * cp;

  const cy = Math.cos(-yaw);
  const sy = Math.sin(-yaw);
  const x2 = rx * cy + z1 * sy;
  const z2 = -rx * sy + z1 * cy;

  return [x2, y1, z2];
}

function buildFibonacciSphere(count: number): SpherePoint[] {
  const pts: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  let landCounter = 0;

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const { lat, lon } = vecToLatLon(x, y, z);
    const isLand = sampleLand(lat, lon);
    if (isLand) landCounter++;

    pts.push({
      x,
      y,
      z,
      isLand,
      charIndex: isLand ? landCounter - 1 : -1,
    });
  }

  return pts;
}

const SPHERE_POINTS = buildFibonacciSphere(1350);

export const GlobeStudy: React.FC<GlobeStudyProps> = ({
  phrase = 'ELIJDEV·SHOPIFY·WORDPRESS·GLOBAL·',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [pins, setPins] = useState<GlobePin[]>(DEFAULT_PINS);
  const pinsRef = useRef<GlobePin[]>(DEFAULT_PINS);
  const [zoom, setZoom] = useState<number>(1);
  const zoomTargetRef = useRef<number>(1);
  const zoomCurrentRef = useRef<number>(1);

  const rotationRef = useRef({
    yaw: 0.35,
    pitch: 0.24,
    velYaw: 0.0028,
    velPitch: 0,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0,
  });

  const isVisibleRef = useRef<boolean>(true);
  const reducedMotionRef = useRef<boolean>(false);
  const requestDrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pinsRef.current = pins;
    requestDrawRef.current?.();
  }, [pins]);

  useEffect(() => {
    zoomTargetRef.current = zoom;
    requestDrawRef.current?.();
  }, [zoom]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 360;
    let height = 360;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    updateSize();

    const drawFrame = (now: number) => {
      const rot = rotationRef.current;

      // Smooth zoom interpolation
      zoomCurrentRef.current += (zoomTargetRef.current - zoomCurrentRef.current) * 0.14;

      // Smooth hover tilt interpolation
      rot.tiltX += (rot.targetTiltX - rot.tiltX) * 0.08;
      rot.tiltY += (rot.targetTiltY - rot.tiltY) * 0.08;

      if (!rot.isDragging) {
        if (!reducedMotionRef.current) {
          // Return yaw velocity smoothly toward steady ambient spin
          rot.velYaw += (0.0028 - rot.velYaw) * 0.035;
          rot.yaw += rot.velYaw;
        } else {
          rot.velYaw *= 0.85;
          rot.yaw += rot.velYaw;
        }
        rot.velPitch *= 0.88;
        rot.pitch = Math.max(-0.95, Math.min(0.95, rot.pitch + rot.velPitch));
      }

      const activeYaw = rot.yaw + rot.tiltX * 0.18;
      const activePitch = Math.max(-1.05, Math.min(1.05, rot.pitch + rot.tiltY * 0.14));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseR = Math.min(width, height) * 0.39;
      const radius = baseR * zoomCurrentRef.current;

      // Subtle atmospheric teal halo behind sphere
      const outerHalo = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 1.24);
      outerHalo.addColorStop(0, 'rgba(3, 74, 70, 0.22)');
      outerHalo.addColorStop(0.7, 'rgba(14, 176, 164, 0.07)');
      outerHalo.addColorStop(1, 'rgba(5, 6, 8, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Core obsidian globe fill with directional specular shading
      const bodyGrad = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.3,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      bodyGrad.addColorStop(0, '#0d191b');
      bodyGrad.addColorStop(0.65, '#070b0d');
      bodyGrad.addColorStop(1, '#030507');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Crisp orbital rim stroke
      ctx.strokeStyle = 'rgba(14, 176, 164, 0.28)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Clip interior points to circle radius
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 0.5, 0, Math.PI * 2);
      ctx.clip();

      const scaleFactor = (radius / 145);
      const fontSize = Math.max(7, Math.min(11, 8.2 * scaleFactor));
      ctx.font = `700 ${fontSize}px Montserrat, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cleanPhrase = phrase || 'ELIJDEV·GLOBAL·';
      const phraseLen = cleanPhrase.length;

      // Render back-to-front or front hemisphere points
      for (let i = 0; i < SPHERE_POINTS.length; i++) {
        const pt = SPHERE_POINTS[i];
        const [rx, ry, rz] = rotatePoint(pt.x, pt.y, pt.z, activeYaw, activePitch);

        if (rz < -0.08) continue;

        const px = cx + rx * radius;
        const py = cy + ry * radius;
        const depth = Math.max(0, Math.min(1, (rz + 0.08) / 1.08));

        // Upper-left key light shading
        const light = Math.max(0.15, Math.min(1, (-rx * 0.35 - ry * 0.42 + rz * 0.84 + 0.35) / 1.15));

        if (pt.isLand) {
          // Halftone square for land cell
          const sq = (2.6 + depth * 3.4 * light) * Math.min(1.35, scaleFactor);
          const alpha = 0.24 + depth * 0.56 * light;
          ctx.fillStyle = `rgba(14, 176, 164, ${alpha.toFixed(3)})`;
          ctx.fillRect(px - sq * 0.5, py - sq * 0.5, sq, sq);

          // Crisp repeating letter across illuminated land cells
          if (rz > 0.14) {
            const ch = cleanPhrase[pt.charIndex % phraseLen];
            if (ch && ch !== ' ') {
              const textAlpha = Math.min(0.95, 0.25 + depth * 0.72 * light);
              ctx.fillStyle = light > 0.62
                ? `rgba(241, 253, 252, ${textAlpha.toFixed(3)})`
                : `rgba(143, 240, 232, ${textAlpha.toFixed(3)})`;
              ctx.fillText(ch, px, py + 0.3);
            }
          }
        } else {
          // Subtle stippled ocean dot
          const dotAlpha = 0.07 + depth * 0.16 * light;
          const dotSize = Math.max(1, 1.35 * Math.min(1.25, scaleFactor));
          ctx.fillStyle = `rgba(148, 163, 184, ${dotAlpha.toFixed(3)})`;
          ctx.fillRect(px - dotSize * 0.5, py - dotSize * 0.5, dotSize, dotSize);
        }
      }

      ctx.restore();

      // Render front-side pins with glowing beacon rings
      const currentPins = pinsRef.current;
      for (let i = 0; i < currentPins.length; i++) {
        const pin = currentPins[i];
        const [vx, vy, vz] = latLonToVec(pin.lat, pin.lon);
        const [rx, ry, rz] = rotatePoint(vx, vy, vz, activeYaw, activePitch);

        if (rz <= 0.02) continue;

        const px = cx + rx * radius;
        const py = cy + ry * radius;
        const depthAlpha = Math.min(1, (rz - 0.02) * 3.5);

        // Subtle pulse phase without offscreen waste
        const phase = reducedMotionRef.current ? 0.35 : ((now * 0.0018 + i * 0.7) % 1);
        const ringR = (5 + phase * 11) * Math.min(1.25, scaleFactor);
        const ringAlpha = (1 - phase) * 0.6 * depthAlpha;

        ctx.strokeStyle = `rgba(14, 176, 164, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(px, py, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Outer halo + crisp pin core
        ctx.fillStyle = `rgba(14, 176, 164, ${(0.95 * depthAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 4.2 * Math.min(1.2, scaleFactor), 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.9 * Math.min(1.2, scaleFactor), 0, Math.PI * 2);
        ctx.fill();

        // Compact readable pin label for front-facing pins
        if (rz > 0.32 && pin.label) {
          ctx.font = '600 10px Montserrat, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          const tx = px + 8;
          const ty = py;
          ctx.fillStyle = `rgba(3, 5, 7, ${(0.72 * depthAlpha).toFixed(3)})`;
          const textW = ctx.measureText(pin.label).width;
          ctx.fillRect(tx - 3, ty - 7, textW + 6, 14);
          ctx.fillStyle = `rgba(240, 253, 252, ${(0.92 * depthAlpha).toFixed(3)})`;
          ctx.fillText(pin.label, tx, ty);
        }
      }
    };

    let running = false;
    const tick = (now: number) => {
      if (!isVisibleRef.current) {
        running = false;
        return;
      }
      drawFrame(now);

      const rot = rotationRef.current;
      const zoomSettled = Math.abs(zoomTargetRef.current - zoomCurrentRef.current) < 0.002;
      const tiltSettled =
        Math.abs(rot.targetTiltX - rot.tiltX) < 0.002 &&
        Math.abs(rot.targetTiltY - rot.tiltY) < 0.002;
      const inertiaSettled = Math.abs(rot.velYaw) < 0.0002 && Math.abs(rot.velPitch) < 0.0002;

      if (reducedMotionRef.current && !rot.isDragging && zoomSettled && tiltSettled && inertiaSettled) {
        running = false;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!running && isVisibleRef.current) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    requestDrawRef.current = ensureLoop;

    const ro = new ResizeObserver(() => {
      updateSize();
      drawFrame(performance.now());
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = Boolean(entry?.isIntersecting);
        if (isVisibleRef.current) {
          ensureLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
          running = false;
        }
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(container);

    // Draw initial frame synchronously
    drawFrame(performance.now());
    ensureLoop();

    return () => {
      ro.disconnect();
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      requestDrawRef.current = null;
    };
  }, [phrase]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const rot = rotationRef.current;
    rot.isDragging = true;
    rot.lastX = e.clientX;
    rot.lastY = e.clientY;
    rot.downX = e.clientX;
    rot.downY = e.clientY;
    rot.velYaw = 0;
    rot.velPitch = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    requestDrawRef.current?.();
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const rot = rotationRef.current;
    const rect = e.currentTarget.getBoundingClientRect();

    if (rot.isDragging) {
      const dx = e.clientX - rot.lastX;
      const dy = e.clientY - rot.lastY;
      rot.lastX = e.clientX;
      rot.lastY = e.clientY;

      const sensitivity = 0.0065 / zoomCurrentRef.current;
      rot.yaw += dx * sensitivity;
      rot.pitch = Math.max(-0.95, Math.min(0.95, rot.pitch + dy * sensitivity));
      rot.velYaw = dx * sensitivity * 0.45;
      rot.velPitch = dy * sensitivity * 0.45;
      requestDrawRef.current?.();
      return;
    }

    if (rect.width > 0 && rect.height > 0) {
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rot.targetTiltX = nx;
      rot.targetTiltY = ny;
      requestDrawRef.current?.();
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const rot = rotationRef.current;
    const moved = Math.hypot(e.clientX - rot.downX, e.clientY - rot.downY);
    rot.isDragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Treat short tap/click as dropping a custom location pin on the globe surface
    if (moved < 5) {
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.width * 0.5;
      const cy = rect.height * 0.5;
      const radius = Math.min(rect.width, rect.height) * 0.39 * zoomCurrentRef.current;
      const localX = e.clientX - rect.left - cx;
      const localY = e.clientY - rect.top - cy;
      const nx = localX / radius;
      const ny = localY / radius;
      const r2 = nx * nx + ny * ny;

      if (r2 <= 1) {
        const nz = Math.sqrt(Math.max(0, 1 - r2));
        const activeYaw = rot.yaw + rot.tiltX * 0.18;
        const activePitch = Math.max(-1.05, Math.min(1.05, rot.pitch + rot.tiltY * 0.14));
        const [ox, oy, oz] = inverseRotatePoint(nx, ny, nz, activeYaw, activePitch);
        const { lat, lon } = vecToLatLon(ox, oy, oz);
        const latTag = `${Math.abs(lat).toFixed(0)}°${lat >= 0 ? 'N' : 'S'}`;
        const lonTag = `${Math.abs(lon).toFixed(0)}°${lon >= 0 ? 'E' : 'W'}`;

        setPins((prev) => [
          ...prev,
          {
            id: `pin-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            lat,
            lon,
            label: `${latTag}, ${lonTag}`,
            isDefault: false,
            createdAt: performance.now(),
          },
        ]);
      }
    }

    requestDrawRef.current?.();
  }, []);

  const handlePointerLeave = useCallback(() => {
    const rot = rotationRef.current;
    rot.isDragging = false;
    rot.targetTiltX = 0;
    rot.targetTiltY = 0;
    requestDrawRef.current?.();
  }, []);

  // Only zoom on modifier-wheel (Ctrl/Meta pinch) so normal vertical page scroll stays uninterrupted
  const handleWheel = useCallback((e: React.WheelEvent<HTMLCanvasElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom((prev) => Math.max(0.8, Math.min(1.55, Number((prev + delta).toFixed(2)))));
  }, []);

  const customPinCount = pins.filter((p) => !p.isDefault).length;

  const handleReset = () => {
    rotationRef.current.yaw = 0.35;
    rotationRef.current.pitch = 0.24;
    rotationRef.current.velYaw = 0.0028;
    rotationRef.current.velPitch = 0;
    setZoom(1);
    setPins(DEFAULT_PINS);
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div
        ref={containerRef}
        className="relative w-full aspect-square max-w-[390px] mx-auto select-none"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerLeave}
          onPointerLeave={handlePointerLeave}
          onWheel={handleWheel}
          aria-label="Interactive halftone typographic globe showing global client reach. Drag horizontally to spin, or click the globe to drop a pin."
          className="w-full h-full block cursor-grab active:cursor-grabbing touch-pan-y"
        />
      </div>

      {/* Compact single-line controls & metadata */}
      <div className="w-full max-w-[390px] mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[14px] font-montserrat text-slate-300 tabular-nums">
          <MapPin className="w-4 h-4 text-[#0eb0a4] shrink-0" aria-hidden="true" />
          <span>{pins.length} pins</span>
          {customPinCount > 0 && (
            <>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <button
                type="button"
                onClick={() => setPins(DEFAULT_PINS)}
                className="text-[14px] font-montserrat font-semibold text-[#0eb0a4] hover:text-white transition-colors underline underline-offset-4 whitespace-nowrap"
              >
                Clear custom
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out globe"
            className="w-10 h-10 rounded-lg border border-white/15 bg-[#0e1416] text-slate-200 hover:border-[#0eb0a4]/60 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0eb0a4]"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="min-w-[44px] text-center text-[14px] font-montserrat font-semibold text-slate-300 tabular-nums">
            {zoom.toFixed(1)}x
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.55, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in globe"
            className="w-10 h-10 rounded-lg border border-white/15 bg-[#0e1416] text-slate-200 hover:border-[#0eb0a4]/60 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0eb0a4]"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset globe view and pins"
            title="Reset globe"
            className="w-10 h-10 rounded-lg border border-white/15 bg-[#0e1416] text-slate-200 hover:border-[#0eb0a4]/60 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0eb0a4]"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
