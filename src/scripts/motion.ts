// Scroll and reveal helpers shared by the /press and /marker landing variants.
const clamp = (v: number) => Math.min(1, Math.max(0, v));
type Scrub = { el: HTMLElement; pin: boolean; cur: number; shown: number };
type Belt = { track: HTMLElement; speed: number; x: number; half: number };

const hooks: ((v: number) => void)[] = [];
/** Runs `fn` once per animation frame with the smoothed scroll velocity in px per frame. */
export function frame(fn: (v: number) => void) { hooks.push(fn); }

function split(el: HTMLElement) {
  el.setAttribute("aria-label", el.textContent!.replace(/\s+/g, " ").trim());
  let i = 0;
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        for (const part of child.textContent!.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(" "); continue; }
          const outer = document.createElement("span");
          outer.className = "w";
          outer.setAttribute("aria-hidden", "true");
          const inner = document.createElement("span");
          inner.style.setProperty("--i", String(i++));
          inner.textContent = part;
          outer.append(inner);
          frag.append(outer);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === 1) walk(child);
    }
  };
  walk(el);
}

export function motion() {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  document.querySelectorAll<HTMLElement>("[data-split]").forEach(split);

  const seen = document.querySelectorAll<HTMLElement>("[data-rv],[data-split]");
  const count = (el: HTMLElement) => {
    el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
      const to = Number(n.dataset.count);
      if (still) { n.textContent = String(to); return; }
      const t0 = performance.now();
      const step = (now: number) => {
        const u = clamp((now - t0) / 1400);
        n.textContent = String(Math.round(to * (1 - Math.pow(1 - u, 4))));
        if (u < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
  if (still) seen.forEach((el) => { el.classList.add("in"); count(el); });
  else {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        count(e.target as HTMLElement);
        io.unobserve(e.target);
      }
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    seen.forEach((el) => io.observe(el));
  }

  const scrubs: Scrub[] = [...document.querySelectorAll<HTMLElement>("[data-scrub],[data-pin]")]
    .map((el) => ({ el, pin: el.hasAttribute("data-pin"), cur: -1, shown: -1 }));
  const goal = (s: Scrub) => {
    const r = s.el.getBoundingClientRect(), vh = innerHeight;
    return s.pin ? clamp(-r.top / Math.max(1, r.height - vh)) : clamp((vh - r.top) / (vh + r.height));
  };

  const belts: Belt[] = [...document.querySelectorAll<HTMLElement>("[data-marquee]")].map((el) => {
    const track = el.firstElementChild as HTMLElement;
    const copy = track.cloneNode(true) as HTMLElement;
    [...copy.children].forEach((c) => { c.setAttribute("aria-hidden", "true"); track.append(c); });
    return { track, speed: Number(el.dataset.marquee) || 1, x: 0, half: 0 };
  });
  const measure = () => belts.forEach((b) => (b.half = b.track.scrollWidth / 2));
  measure();
  addEventListener("resize", measure);
  document.fonts?.ready.then(measure);

  if (!still && matchMedia("(hover:hover)").matches) {
    document.querySelectorAll<HTMLElement>("[data-magnet]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--tx", `${(e.clientX - r.left - r.width / 2) * 0.22}px`);
        el.style.setProperty("--ty", `${(e.clientY - r.top - r.height / 2) * 0.32}px`);
      });
      el.addEventListener("pointerleave", () => { el.style.setProperty("--tx", "0px"); el.style.setProperty("--ty", "0px"); });
    });
  }

  let lastY = scrollY, vel = 0;
  const tick = () => {
    const y = scrollY;
    vel += (y - lastY - vel) * 0.18;
    lastY = y;
    if (Math.abs(vel) < 0.01) vel = 0;
    for (const s of scrubs) {
      const g = goal(s);
      s.cur = s.cur < 0 || still ? g : s.cur + (g - s.cur) * 0.16;
      if (Math.abs(g - s.cur) < 0.0003) s.cur = g;
      if (Math.abs(s.cur - s.shown) > 0.0002) { s.shown = s.cur; s.el.style.setProperty("--p", s.cur.toFixed(4)); }
    }
    if (!still) {
      for (const b of belts) {
        if (!b.half) continue;
        b.x -= (0.7 + Math.abs(vel) * 0.12) * b.speed;
        if (b.x <= -b.half) b.x += b.half;
        if (b.x > 0) b.x -= b.half;
        b.track.style.transform = `translate3d(${b.x.toFixed(2)}px,0,0)`;
      }
    }
    root.style.setProperty("--v", vel.toFixed(2));
    for (const h of hooks) h(vel);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return { still };
}
