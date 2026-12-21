const DURATION_MS = 1000;
// The gallery runs Energy Halo Blast for 1160ms; 1000ms keeps repeats snappy.
// Swap the view once the blast front is clearly under way, then hold the swap
// until the destination has committed (route pushes render asynchronously).
const SWAP_AT = 0.18;
const HOLD_UNTIL = 0.62;
const MAX_WAIT_MS = 1500;

const VERTEX = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Adapted from the "Energy Halo Blast" fragment shader in animation-gallery-xi.vercel.app.
// The gallery mixes snapshots of the old and new screens; here the old screen is a DOM
// clone masked to a circular hole, so this pass only draws the holographic ripple,
// the compressed band ahead of the front, and the bright core at the origin.
const FRAGMENT = `
precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_origin;
uniform float u_progress;
uniform float u_max_distance;
uniform float u_time;
uniform float u_dpr;
uniform float u_fade;

varying vec2 v_uv;

void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  float d = length(delta);
  float life = sin(3.14159265 * u_progress);

  float radius = u_progress * (u_max_distance + 200.0 * u_dpr);
  float front = d - radius;

  float rings = sin(front * 0.07 / u_dpr - u_time * 6.0);
  float ringEnergy = exp(-abs(front) * 0.006 / u_dpr) * life;
  float halo = pow(max(0.0, rings), 3.0) * ringEnergy;
  float crest = pow(max(0.0, rings), 8.0) * ringEnergy;
  float compress = (1.0 - smoothstep(0.0, 120.0 * u_dpr, abs(front))) * life;

  // Bright bloom at the point of origin, strongest early in the blast.
  float core = exp(-d / (90.0 * u_dpr)) * pow(1.0 - u_progress, 1.5);
  float coreRing = exp(-abs(d - radius * 0.35) / (18.0 * u_dpr)) * pow(1.0 - u_progress, 2.0);

  vec3 rgb = halo * vec3(0.42, 0.62, 1.0);
  rgb += crest * vec3(0.78, 0.88, 1.0);
  rgb += compress * 0.06 * vec3(0.5, 0.66, 1.0);
  rgb += core * vec3(0.85, 0.92, 1.0) + coreRing * vec3(0.55, 0.72, 1.0);

  float alpha = clamp(halo * 0.85 + crest + compress * 0.10 + core * 0.9 + coreRing * 0.6, 0.0, 1.0);
  gl_FragColor = vec4(rgb * u_fade, alpha * u_fade);
}
`;

function HOLD_UNTIL_RADIUS(maxDistance: number) {
  return easeInOutCubic(HOLD_UNTIL) * (maxDistance + 200);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/** Snapshot of the current screen: a fixed, inert clone that the blast punches a hole through. */
function cloneScreen() {
  const layer = document.createElement("div");
  layer.className = "halo-blast-old";
  layer.setAttribute("aria-hidden", "true");
  layer.setAttribute("inert", "");
  layer.dataset.haloBlast = "";
  const clone = document.body.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-halo-blast], script, iframe, video, audio").forEach((n) => n.remove());
  clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
  clone.querySelectorAll<HTMLElement>("*").forEach((n) => {
    n.style.animation = "none";
    n.style.transition = "none";
  });
  clone.classList.add("halo-blast-clone");
  clone.style.top = `${-window.scrollY}px`;
  layer.appendChild(clone);
  document.body.appendChild(layer);
  return layer;
}

function setHole(layer: HTMLElement, x: number, y: number, radius: number, feather: number) {
  const inner = Math.max(0, radius - feather);
  const outer = Math.max(0.01, radius + feather);
  const mask = `radial-gradient(circle at ${x}px ${y}px, transparent 0, transparent ${inner}px, #000 ${outer}px)`;
  layer.style.setProperty("-webkit-mask-image", mask);
  layer.style.setProperty("mask-image", mask);
}

let cancelActive: (() => void) | null = null;

/**
 * Energy Halo Blast transition. The blast starts at `origin` (viewport px) and its
 * circular front expands outward; the new screen is revealed inside the front,
 * behind the holographic ripple. Resolves once every overlay is removed.
 */
export function playEnergyHaloBlast(
  origin: { x: number; y: number },
  onSwap: () => void,
  isSettled: () => boolean = () => true,
) {
  cancelActive?.();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onSwap();
    return Promise.resolve();
  }

  const old = cloneScreen();
  const canvas = document.createElement("canvas");
  canvas.className = "halo-blast";
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.haloBlast = "";
  document.body.appendChild(canvas);

  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  const vertex = gl ? compile(gl, gl.VERTEX_SHADER, VERTEX) : null;
  const fragment = gl ? compile(gl, gl.FRAGMENT_SHADER, FRAGMENT) : null;
  const program = gl ? gl.createProgram() : null;
  const buffer = gl ? gl.createBuffer() : null;
  const useGl = Boolean(gl && vertex && fragment && program && buffer);

  let dpr = 1;
  let maxDistance = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    maxDistance = Math.hypot(
      Math.max(origin.x, w - origin.x),
      Math.max(origin.y, h - origin.y),
    );
    if (!gl) return;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  let u: Record<string, WebGLUniformLocation | null> = {};
  if (useGl && gl && program && buffer) {
    gl.attachShader(program, vertex!);
    gl.attachShader(program, fragment!);
    gl.linkProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    gl.useProgram(program);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    for (const name of ["u_resolution", "u_origin", "u_progress", "u_max_distance", "u_time", "u_dpr", "u_fade"]) {
      u[name] = gl.getUniformLocation(program, name);
    }
  }
  resize();

  let frame = 0;
  let swapped = false;
  let done = false;
  let frozenRadius: number | null = null;
  const start = performance.now();

  return new Promise<void>((resolve) => {
    const cleanup = () => {
      if (done) return;
      done = true;
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      if (gl && useGl) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
      }
      canvas.remove();
      old.remove();
      if (cancelActive === cancel) cancelActive = null;
      resolve();
    };
    const cancel = () => {
      if (!swapped) {
        swapped = true;
        onSwap();
      }
      cleanup();
    };
    cancelActive = cancel;

    const draw = (now: number) => {
      if (done) return;
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / DURATION_MS);
      const progress = easeInOutCubic(linear);

      if (!swapped && progress >= SWAP_AT) {
        swapped = true;
        onSwap();
      }

      // Front radius in CSS px, matching the gallery: progress * (maxDistance + 200).
      let radius = progress * (maxDistance + 200);
      const settled = swapped && isSettled();
      if (swapped && !settled && progress >= HOLD_UNTIL && elapsed < MAX_WAIT_MS) {
        // Destination not committed yet: park the front until it is, so the old screen never shows through.
        frozenRadius ??= HOLD_UNTIL_RADIUS(maxDistance);
        radius = frozenRadius;
      }
      setHole(old, origin.x, origin.y, radius, 40);

      if (useGl && gl) {
        gl.uniform2f(u.u_resolution, canvas.width, canvas.height);
        // px.y runs top-to-bottom in this shader (v_uv.y = 0 at the top).
        gl.uniform2f(u.u_origin, origin.x * dpr, origin.y * dpr);
        gl.uniform1f(u.u_progress, frozenRadius !== null && !settled ? HOLD_UNTIL : progress);
        gl.uniform1f(u.u_max_distance, maxDistance * dpr);
        gl.uniform1f(u.u_time, elapsed / 1000);
        gl.uniform1f(u.u_dpr, dpr);
        gl.uniform1f(u.u_fade, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      const finished = linear >= 1 && (settled || !swapped || elapsed >= MAX_WAIT_MS);
      if (!finished) {
        frame = requestAnimationFrame(draw);
        return;
      }
      if (!swapped) {
        swapped = true;
        onSwap();
      }
      cleanup();
    };

    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
  });
}
