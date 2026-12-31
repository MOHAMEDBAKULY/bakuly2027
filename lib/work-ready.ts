let ready = false;
const listeners = new Set<() => void>();

export function markWorkReady() {
  if (ready) return;
  ready = true;
  for (const listener of listeners) listener();
}

export function subscribeWorkReady(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getWorkReady() {
  return ready;
}
