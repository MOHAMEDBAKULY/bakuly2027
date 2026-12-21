const DURATION_MS = 900;
const SWAP_AT = 0.48;

const VERTEX = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = vec2(a_position.x * 0.5 + 0.5, 0.5 - a_position.y * 0.5);
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_origin;
uniform float u_progress;
uniform float u_time;
uniform float u_reveal_mode;
uniform float u_lift;

varying vec2 v_uv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  vec2 px = v_uv * u_resolution;
  vec2 delta = px - u_origin;
  vec2 domain = px / u_resolution.y;
  vec2 drift = vec2(u_time * 0.16, u_progress * 1.15);
  float low = valueNoise(domain * 2.15 + drift);
  float mid = valueNoise(domain * 4.4 - drift * 0.7) * 0.5;
  float flow = low * 0.72 + mid;
  float ribbonA = sin(domain.y * 7.4 + flow * 4.6 - u_progress * 8.4 + delta.x * 0.0032);
  float ribbonB = sin(domain.y * 12.0 - domain.x * 2.1 + flow * 2.6 - u_progress * 5.2);
  float band = smoothstep(0.28, 0.9, 0.5 + 0.36 * ribbonA + 0.18 * ribbonB);
  float front = dot(px - u_origin, normalize(vec2(0.55, 0.84))) + u_progress * (u_resolution.x + u_resolution.y) - u_resolution.y * 0.55;
  float settle = smoothstep(0.84, 1.0, u_progress);
  float reveal = smoothstep(-100.0, 88.0, front + (flow - 0.5) * 160.0);
  reveal = mix(reveal, 1.0, settle);
  band *= 1.0 - settle;

  float cover = u_reveal_mode < 0.5 ? reveal : (1.0 - u_lift);
  // Nairobi Time orb stops: cyan, indigo, violet, magenta.
  vec3 cyan = vec3(0.133, 0.902, 0.941);
  vec3 indigo = vec3(0.231, 0.510, 0.965);
  vec3 violet = vec3(0.545, 0.361, 0.965);
  vec3 magenta = vec3(0.925, 0.282, 0.600);
  float trail = clamp(reveal, 0.0, 1.0);
  float seam = 1.0 - abs(reveal - 0.5) * 1.4;
  vec3 aurora = mix(cyan, indigo, smoothstep(0.0, 0.28, trail));
  aurora = mix(aurora, violet, smoothstep(0.28, 0.62, trail));
  aurora = mix(aurora, magenta, smoothstep(0.58, 0.95, trail));
  vec3 rgb = vec3(0.039, 0.039, 0.047);
  rgb += band * max(seam, 0.0) * aurora * 0.78;
  rgb += band * (1.0 - trail) * cyan * 0.35;
  rgb += pow(band, 8.0) * mix(cyan, magenta, trail);
  float alpha = clamp(cover + band * 0.35 * (1.0 - u_lift), 0.0, 1.0);
  gl_FragColor = vec4(rgb, alpha);
}
`;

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

function mountCanvas() {
  const canvas = document.createElement("canvas");
  canvas.className = "polar-veil";
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.polarVeil = "";
  document.body.appendChild(canvas);
  return canvas;
}

function playCssFallback(onSwap: () => void) {
  const veil = document.createElement("div");
  veil.className = "polar-veil polar-veil-fallback";
  veil.setAttribute("aria-hidden", "true");
  veil.dataset.polarVeil = "";
  document.body.appendChild(veil);
  return new Promise<void>((resolve) => {
    let swapped = false;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      veil.style.setProperty("--veil-progress", String(easeInOutCubic(t)));
      if (!swapped && easeInOutCubic(t) >= SWAP_AT) {
        swapped = true;
        onSwap();
      }
      if (t < 1) {
        requestAnimationFrame(tick);
        return;
      }
      if (!swapped) onSwap();
      veil.remove();
      resolve();
    };
    requestAnimationFrame(tick);
  });
}

/** Full-screen Polar Light Veil. Swaps the view near the midpoint, then removes the overlay. */
export function playPolarVeil(origin: { x: number; y: number }, onSwap: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onSwap();
    return Promise.resolve();
  }

  const canvas = mountCanvas();
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) {
    canvas.remove();
    return playCssFallback(onSwap);
  }

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  if (!vertex || !fragment || !program || !buffer) {
    canvas.remove();
    return playCssFallback(onSwap);
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.remove();
    return playCssFallback(onSwap);
  }

  const position = gl.getAttribLocation(program, "a_position");
  const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
  const originLoc = gl.getUniformLocation(program, "u_origin");
  const progressLoc = gl.getUniformLocation(program, "u_progress");
  const timeLoc = gl.getUniformLocation(program, "u_time");
  const modeLoc = gl.getUniformLocation(program, "u_reveal_mode");
  const liftLoc = gl.getUniformLocation(program, "u_lift");

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  gl.useProgram(program);
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(window.innerWidth * dpr));
    const height = Math.max(1, Math.round(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(resolutionLoc, width, height);
    gl.uniform2f(originLoc, origin.x * dpr, origin.y * dpr);
  };

  let frame = 0;
  let swapped = false;
  const start = performance.now();

  return new Promise<void>((resolve) => {
    const cleanup = () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
      resolve();
    };

    const draw = (now: number) => {
      const linear = Math.min(1, (now - start) / DURATION_MS);
      const progress = easeInOutCubic(linear);
      // The authentic front crosses the screen by mid-progress; finish that sweep by the swap,
      // then hold the veil until settle lifts it.
      const sweep = Math.min(1, progress / SWAP_AT);
      const lift = progress <= 0.84 ? 0 : (progress - 0.84) / 0.16;
      if (!swapped && progress >= SWAP_AT) {
        swapped = true;
        onSwap();
      }
      resize();
      gl.uniform1f(progressLoc, sweep);
      gl.uniform1f(timeLoc, (now - start) / 1000);
      gl.uniform1f(modeLoc, swapped ? 1 : 0);
      gl.uniform1f(liftLoc, swapped ? lift : 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (linear < 1) {
        frame = requestAnimationFrame(draw);
        return;
      }
      if (!swapped) onSwap();
      cleanup();
    };

    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
  });
}
