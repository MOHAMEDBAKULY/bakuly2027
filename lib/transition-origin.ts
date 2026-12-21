export type TransitionOrigin = { x: number; y: number };

type ActivationLike = {
  clientX: number;
  clientY: number;
  detail: number;
  currentTarget: EventTarget | null;
};

/**
 * Viewport point a screen transition should blast from: the pointer position for
 * mouse/touch, or the activated element's center for keyboard activation
 * (Enter/Space report clientX = clientY = 0).
 */
export function originFromEvent(event: ActivationLike): TransitionOrigin {
  const keyboard = event.detail === 0 || (event.clientX === 0 && event.clientY === 0);
  const target = event.currentTarget;
  if (keyboard && target instanceof Element) {
    const rect = target.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return { x: event.clientX, y: event.clientY };
}
