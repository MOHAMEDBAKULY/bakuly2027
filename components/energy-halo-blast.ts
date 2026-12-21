// Energy Halo Blast, refined: an origin-aware circular reveal of the new screen, drawn by the
// browser's View Transitions API from GPU snapshot layers, with a soft ripple of transform/opacity
// rings on top. No DOM clone, no WebGL, no per-frame JS. Browsers without View Transitions (or
// engines that reject path clips) fall back to a clip-path reveal of a frozen clone.

// Full-viewport spatial transition: past the 300ms UI budget because it crosses the whole screen,
// far shorter than the old 1000ms.
const DURATION_MS = 480;
// Strong ease-out (quint-like): the front moves on the very first frame and settles gently.
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
// Rings start this far out (px) so the wave is visible on the first frames.
const RING_START_PX = 28;
// Longest we wait for a route change (case study pages) to commit before revealing anyway.
const ROUTE_WAIT_MS = 400;

type Origin = { x: number; y: number };

type Active = {
  ripple: HTMLElement;
  old: HTMLElement | null;
  vt: ViewTransition | null;
  anim: Animation | null;
  swapped: boolean;
  swap: () => void;
  done: () => void;
  watchdog: number;
};

type ViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
};

let active: Active | null = null;

function maxRadius(o: Origin) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  return Math.ceil(Math.hypot(Math.max(o.x, w - o.x), Math.max(o.y, h - o.y))) + 2;
}

/** Soft concentric rings + a faint origin glow, centred on the origin, in the top layer. */
function mountRipple(o: Origin, radius: number) {
  const el = document.createElement("div");
  el.className = "halo-ripple";
  el.setAttribute("aria-hidden", "true");
  el.setAttribute("popover", "manual");
  el.dataset.halo = "";
  el.style.left = o.x + "px";
  el.style.top = o.y + "px";
  el.style.setProperty("--halo-d", radius * 2 + "px");
  el.style.setProperty("--halo-s0", Math.min(0.2, RING_START_PX / radius).toFixed(4));
  el.innerHTML =
    '<i class="halo-glow"></i><i class="halo-ring"></i><i class="halo-ring halo-ring-2"></i><i class="halo-ring halo-ring-3"></i>';
  document.body.appendChild(el);
  try {
    (el as HTMLElement & { showPopover?: () => void }).showPopover?.();
  } catch {}
  return el;
}

/** Frozen, inert copy of the current screen (fallback only). */
function cloneScreen() {
  const layer = document.createElement("div");
  layer.className = "halo-old";
  layer.setAttribute("aria-hidden", "true");
  layer.setAttribute("inert", "");
  layer.dataset.halo = "";
  const clone = document.body.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-halo], script, iframe, video, audio").forEach((n) => n.remove());
  clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
  const src = document.body.querySelectorAll("canvas");
  clone.querySelectorAll("canvas").forEach((c, i) => {
    try {
      c.getContext("2d")?.drawImage(src[i], 0, 0);
    } catch {}
  });
  clone.classList.add("halo-clone");
  clone.style.top = -window.scrollY + "px";
  layer.appendChild(clone);
  document.body.appendChild(layer);
  return layer;
}

function holeClip(o: Origin, r: number) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const k = Math.max(r, 0.01);
  return (
    'path(evenodd, "M0 0H' + w + "V" + h + "H0Z " +
    "M" + (o.x - k) + " " + o.y +
    "a" + k + " " + k + " 0 1 0 " + 2 * k + " 0" +
    "a" + k + " " + k + " 0 1 0 " + (-2 * k) + ' 0Z")'
  );
}

function teardown(state: Active) {
  window.clearTimeout(state.watchdog);
  try {
    (state.ripple as HTMLElement & { hidePopover?: () => void }).hidePopover?.();
  } catch {}
  state.ripple.remove();
  state.old?.remove();
  document.documentElement.classList.remove("halo-vt");
  if (active === state) active = null;
}

/** Wait until the destination has committed (route transitions), capped. */
async function waitSettled(isSettled: () => boolean) {
  const start = performance.now();
  while (!isSettled() && performance.now() - start < ROUTE_WAIT_MS) {
    await new Promise((r) => setTimeout(r, 16));
  }
}

/**
 * Energy Halo Blast transition. The blast starts at the origin (viewport px) and a circular
 * front expands outward, revealing the new screen inside it behind a soft ripple.
 * Resolves once every overlay is removed.
 */
export function playEnergyHaloBlast(origin: Origin, onSwap: () => void, isSettled: () => boolean = () => true) {
  // A new trigger mid-flight finishes the previous transition at once instead of being dropped.
  if (active) {
    const prev = active;
    if (!prev.swapped) {
      prev.swapped = true;
      prev.swap();
    }
    try {
      prev.vt?.skipTransition();
    } catch {}
    prev.anim?.cancel();
    teardown(prev);
    prev.done();
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onSwap();
    return Promise.resolve();
  }

  const radius = maxRadius(origin);
  const root = document.documentElement;
  const state: Active = {
    ripple: mountRipple(origin, radius),
    old: null,
    vt: null,
    anim: null,
    swapped: false,
    swap: onSwap,
    done: () => {},
    watchdog: 0,
  };
  active = state;

  const doSwap = () => {
    if (!state.swapped) {
      state.swapped = true;
      onSwap();
    }
  };

  const startVT = (document as Document & { startViewTransition?: (cb: () => Promise<void> | void) => ViewTransition })
    .startViewTransition;

  return new Promise<void>((resolve) => {
    state.done = resolve;
    const finish = () => {
      if (active !== state && !state.ripple.isConnected) {
        resolve();
        return;
      }
      doSwap();
      teardown(state);
      resolve();
    };

    if (typeof startVT === "function") {
      root.style.setProperty("--halo-x", origin.x + "px");
      root.style.setProperty("--halo-y", origin.y + "px");
      root.style.setProperty("--halo-r", radius + "px");
      root.classList.add("halo-vt");
      try {
        const vt = startVT.call(document, async () => {
          doSwap();
          await waitSettled(isSettled);
        });
        state.vt = vt;
        vt.ready.catch(() => {});
        vt.finished.then(finish, finish);
        // Safety net: if the transition never settles, still swap and clear every overlay.
        state.watchdog = window.setTimeout(() => {
          try {
            vt.skipTransition();
          } catch {}
          finish();
        }, DURATION_MS + ROUTE_WAIT_MS + 600);
        return;
      } catch {
        root.classList.remove("halo-vt");
      }
    }

    // Fallback: frozen clone on top, circular hole opened with a clip-path animation.
    state.old = cloneScreen();
    doSwap();
    const from = holeClip(origin, 0);
    const to = holeClip(origin, radius);
    state.old.style.clipPath = from;
    try {
      state.anim = state.old.animate([{ clipPath: from }, { clipPath: to }], {
        duration: DURATION_MS,
        easing: EASE_OUT,
        fill: "forwards",
      });
      state.anim.finished.then(finish, finish);
    } catch {
      state.old.style.clipPath = "";
      window.setTimeout(finish, DURATION_MS);
    }
    state.watchdog = window.setTimeout(finish, DURATION_MS + 600);
  });
}

