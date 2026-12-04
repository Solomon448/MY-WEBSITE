import React, { useEffect, useRef, useState } from 'react';

export type GlassIconShape = 'x' | 'torus' | 'sphere' | 'cube' | 'gem';

export interface GlassIconProps {
  shape?: GlassIconShape;
  size?: number;
  tint?: [number, number, number];
  autoRotateSpeed?: number;
  className?: string;
  ariaLabel?: string;
}

const VERTEX_SHADER = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_rot;
uniform int u_shape;
uniform vec3 u_tint;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdSphere(vec3 p, float r) {
  return length(p) - r;
}

float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

float sdOctahedron(vec3 p, float s) {
  p = abs(p);
  return (p.x + p.y + p.z - s) * 0.57735027;
}

float sdCrossX(vec3 p) {
  float d1 = sdCapsule(p, vec3(-0.52, -0.52, 0.0), vec3(0.52, 0.52, 0.0), 0.19);
  float d2 = sdCapsule(p, vec3(-0.52, 0.52, 0.0), vec3(0.52, -0.52, 0.0), 0.19);
  float core = smin(d1, d2, 0.14);
  // Slight lens thickness squash on Z
  return core;
}

float mapScene(vec3 p) {
  p.xz *= rot2(u_rot.x);
  p.yz *= rot2(u_rot.y);

  if (u_shape == 1) {
    // Tilted sculptural torus
    vec3 q = p;
    q.yz *= rot2(0.75);
    return sdTorus(q, vec2(0.54, 0.22));
  } else if (u_shape == 2) {
    // Glass crystal orb with subtle floating equatorial ring
    float s = sdSphere(p, 0.64);
    vec3 q = p;
    q.xy *= rot2(0.55);
    float ring = sdTorus(q, vec2(0.78, 0.065));
    return smin(s, ring, 0.06);
  } else if (u_shape == 3) {
    // Chamfered glass cube
    vec3 q = p;
    q.xy *= rot2(0.45);
    q.yz *= rot2(0.42);
    return sdRoundBox(q, vec3(0.44), 0.14);
  } else if (u_shape == 4) {
    // Faceted gem silhouette
    vec3 q = p;
    q.y *= 0.85;
    float oct = sdOctahedron(q, 0.86) - 0.05;
    return oct;
  }

  // Default: sculptural glass X
  return sdCrossX(p);
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0025, 0.0);
  return normalize(vec3(
    mapScene(p + e.xyy) - mapScene(p - e.xyy),
    mapScene(p + e.yxy) - mapScene(p - e.yxy),
    mapScene(p + e.yyx) - mapScene(p - e.yyx)
  ));
}

// Studio environment + refracted geometric grid behind the glass
vec3 sampleEnv(vec3 dir, vec2 screenUv) {
  float horizon = smoothstep(-0.45, 0.65, dir.y);
  vec3 baseDark = vec3(0.02, 0.04, 0.05);
  vec3 tealGlow = u_tint * 0.95;

  // Studio softbox light strips
  float light1 = smoothstep(0.55, 0.96, dot(dir, normalize(vec3(-0.65, 0.72, 0.45))));
  float light2 = smoothstep(0.62, 0.98, dot(dir, normalize(vec3(0.75, -0.25, 0.55))));
  float rimBand = smoothstep(0.35, 0.85, abs(sin(dir.x * 3.8 + dir.y * 2.4)));

  // Refracted subtle architectural grid behind object
  vec2 gridUv = screenUv + dir.xy * 0.42;
  vec2 grid = abs(fract(gridUv * 5.0 - 0.5) - 0.5) / 0.08;
  float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);

  vec3 env = mix(baseDark, tealGlow * 0.48, horizon * 0.85);
  env += tealGlow * rimBand * 0.35;
  env += vec3(0.95, 0.99, 1.0) * light1 * 1.15;
  env += mix(u_tint, vec3(0.75, 1.0, 0.97), 0.55) * light2 * 0.95;
  env += u_tint * gridLine * 0.28;
  return env;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  vec3 ro = vec3(0.0, 0.0, 2.35);
  vec3 rd = normalize(vec3(uv, -1.45));

  float t = 0.0;
  float d = 0.0;
  float minDist = 100.0;
  bool hit = false;

  for (int i = 0; i < 48; i++) {
    vec3 p = ro + rd * t;
    d = mapScene(p);
    minDist = min(minDist, d);
    if (d < 0.002) {
      hit = true;
      break;
    }
    if (t > 4.2) break;
    t += d * 0.88;
  }

  if (!hit) {
    // Crisp soft outer ambient halo right around glass silhouette
    float halo = exp(-minDist * 13.0) * 0.22;
    outColor = vec4(u_tint * halo, halo * 0.65);
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = calcNormal(p);
  vec3 viewDir = -rd;

  // Fresnel Schlick for optical glass
  float ndotv = clamp(dot(n, viewDir), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 3.0);

  // Chromatic dispersion refraction (R, G, B split IOR)
  vec3 refrR = refract(rd, n, 1.0 / 1.46);
  vec3 refrG = refract(rd, n, 1.0 / 1.52);
  vec3 refrB = refract(rd, n, 1.0 / 1.58);
  vec3 refl = reflect(rd, n);

  float r = sampleEnv(refrR, v_uv).r;
  float g = sampleEnv(refrG, v_uv).g;
  float b = sampleEnv(refrB, v_uv).b;
  vec3 refracted = vec3(r, g, b);

  vec3 reflected = sampleEnv(refl, v_uv);

  // Internal glass tint absorption & specular glints
  vec3 glassBody = mix(refracted * (vec3(0.75) + u_tint * 0.45), reflected, 0.24 + fresnel * 0.68);

  vec3 l1 = normalize(vec3(-0.6, 0.8, 0.7));
  vec3 l2 = normalize(vec3(0.7, -0.4, 0.6));
  float spec1 = pow(max(dot(refl, l1), 0.0), 42.0);
  float spec2 = pow(max(dot(refl, l2), 0.0), 28.0);

  vec3 col = glassBody;
  col += vec3(1.0) * spec1 * 0.95;
  col += mix(u_tint, vec3(1.0), 0.45) * spec2 * 0.55;
  col += mix(u_tint, vec3(0.85, 1.0, 0.98), 0.5) * fresnel * 0.75;

  // Tone map slightly for crisp glossy contrast
  col = col / (col + vec3(0.55));
  col = pow(col, vec3(0.92));

  outColor = vec4(col, 0.98);
}
`;

const SHAPE_INDEX: Record<GlassIconShape, number> = {
  x: 0,
  torus: 1,
  sphere: 2,
  cube: 3,
  gem: 4,
};

export const GlassIcon: React.FC<GlassIconProps> = ({
  shape = 'gem',
  size = 128,
  tint = [0.055, 0.69, 0.64], // #0eb0a4
  autoRotateSpeed = 0.55,
  className = '',
  ariaLabel = 'Interactive 3D glass sculpture',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  const interactionRef = useRef({
    rotX: 0.35,
    rotY: 0.22,
    velX: 0,
    velY: 0,
    tiltX: 0,
    tiltY: 0,
    dragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    inView: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: false,
    });

    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackMode(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackMode(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackMode(true);
      return;
    }

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    const resLoc = gl.getUniformLocation(program, 'u_res');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const rotLoc = gl.getUniformLocation(program, 'u_rot');
    const shapeLoc = gl.getUniformLocation(program, 'u_shape');
    const tintLoc = gl.getUniformLocation(program, 'u_tint');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelSize = Math.round(size * dpr);
    canvas.width = pixelSize;
    canvas.height = pixelSize;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const state = interactionRef.current;

      if (!state.dragging) {
        state.rotX += state.velX + (prefersReducedMotion ? 0 : autoRotateSpeed * dt);
        state.rotY += state.velY;
        state.velX *= 0.94;
        state.velY *= 0.94;
      }

      const finalRotX = state.rotX + state.tiltX * 0.45;
      const finalRotY = state.rotY + state.tiltY * 0.45;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, now * 0.001);
      gl.uniform2f(rotLoc, finalRotX, finalRotY);
      gl.uniform1i(shapeLoc, SHAPE_INDEX[shape]);
      gl.uniform3f(tintLoc, tint[0], tint[1], tint[2]);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (state.inView && (!prefersReducedMotion || state.dragging || Math.abs(state.velX) > 0.001 || Math.abs(state.velY) > 0.001)) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        interactionRef.current.inView = entry.isIntersecting;
        if (entry.isIntersecting) {
          startLoop();
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );

    observer.observe(container);

    // Draw initial frame immediately
    drawFrame(performance.now());

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
      gl.deleteBuffer(quadBuffer);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [shape, size, tint, autoRotateSpeed]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const state = interactionRef.current;

    if (state.dragging) {
      const dx = e.clientX - state.lastPointerX;
      const dy = e.clientY - state.lastPointerY;
      state.velX = dx * 0.012;
      state.velY = dy * 0.012;
      state.rotX += state.velX;
      state.rotY += state.velY;
      state.lastPointerX = e.clientX;
      state.lastPointerY = e.clientY;
    } else {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      state.tiltX = nx;
      state.tiltY = ny;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    interactionRef.current.dragging = true;
    interactionRef.current.lastPointerX = e.clientX;
    interactionRef.current.lastPointerY = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    interactionRef.current.dragging = false;
  };

  const handlePointerLeave = () => {
    interactionRef.current.dragging = false;
    interactionRef.current.tiltX = 0;
    interactionRef.current.tiltY = 0;
  };

  if (fallbackMode) {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        style={{ width: size, height: size }}
        className={`rounded-3xl bg-gradient-to-br from-[#0eb0a4]/30 via-[#034A46]/40 to-white/10 border border-[#0eb0a4]/40 backdrop-blur-md shadow-[0_12px_36px_rgba(14,176,164,0.25)] ${className}`}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      data-cursor="explore"
      data-cursor-text="DRAG"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      style={{ width: size, height: size }}
      className={`relative select-none touch-none cursor-grab active:cursor-grabbing transition-transform duration-300 hover:scale-105 ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block pointer-events-none"
      />
    </div>
  );
};
