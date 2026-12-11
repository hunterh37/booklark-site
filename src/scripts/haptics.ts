// Mobile haptics via web-haptics (Vibration API on Android, hidden switch tap on iOS Safari).
// Browsers only allow haptics after a user gesture, so sequence beats fire once the visitor has touched the page.
import { WebHaptics } from "web-haptics";

type Beat = "light" | "medium" | "heavy" | "success" | "error" | "tick";

const coarse = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const engine = coarse && !reduce ? new WebHaptics() : null;
let touched = false;
if (engine) ["pointerdown", "touchstart", "keydown"].forEach((e) => addEventListener(e, () => (touched = true), { passive: true, capture: true }));

const TICK = [{ duration: 8, intensity: 0.25 }];

// gesture: true when called from inside a tap handler (works before the page-wide flag is set).
export function buzz(beat: Beat, gesture = false) {
  if (!engine || document.hidden) return;
  const active = gesture || touched || (navigator as any).userActivation?.hasBeenActive;
  if (!active) return;
  engine.trigger(beat === "tick" ? TICK : beat).catch(() => {});
}
