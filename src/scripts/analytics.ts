// GA4 (G-) or GTM (GTM-) behind the cookie banner. Event schema: notes/analytics/EVENTS.md.
// gtag.js loads only after Accept; the choice is kept in localStorage.
declare global { interface Window { dataLayer: unknown[]; gtag: (...a: unknown[]) => void } }
const KEY = "ck";
let loaded = false;
let gtm = false;

type P = Record<string, string | number | boolean | undefined>;

export function track(name: string, params: P = {}) {
  if (!loaded) return;
  const p = { page_path: location.pathname, ...params };
  if (gtm) window.dataLayer.push({ event: name, ...p });
  else window.gtag("event", name, p);
}

const pageType = () => {
  const s = location.pathname.split("/").filter(Boolean)[0];
  return s ? (s === "listen" || s === "blog") && location.pathname.split("/").filter(Boolean).length > 1 ? `${s}_post` : s : "home";
};

// First-touch attribution kept for the whole visit history (localStorage), last-touch per session.
function source(): P {
  const q = new URLSearchParams(location.search);
  const ref = document.referrer ? new URL(document.referrer).hostname : "";
  const now: P = {
    ref: q.get("ref") || undefined,
    utm_source: q.get("utm_source") || undefined,
    utm_medium: q.get("utm_medium") || undefined,
    utm_campaign: q.get("utm_campaign") || undefined,
    utm_content: q.get("utm_content") || undefined,
    referrer_host: ref && ref !== location.hostname ? ref : undefined,
    landing_page: location.pathname,
  };
  if (!localStorage.getItem("ft")) localStorage.setItem("ft", JSON.stringify({ ...now, at: new Date().toISOString().slice(0, 10) }));
  return now;
}

function load(id: string) {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  window.gtag("js", new Date());
  gtm = id.startsWith("GTM-");
  const ft = JSON.parse(localStorage.getItem("ft") || "{}");
  const visits = Number(localStorage.getItem("visits") || 0) + (sessionStorage.getItem("v") ? 0 : 1);
  localStorage.setItem("visits", String(visits));
  sessionStorage.setItem("v", "1");
  const userProps = {
    first_source: ft.ref || ft.utm_source || ft.referrer_host || "direct",
    first_campaign: ft.utm_campaign || "none",
    first_landing: ft.landing_page || "",
    first_seen: ft.at || "",
    visit_count: visits,
    waitlisted: localStorage.getItem("wl") ? "yes" : "no",
  };
  const s = document.createElement("script");
  s.async = true;
  if (gtm) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js", page_type: pageType(), user_properties: userProps });
    s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  } else {
    window.gtag("set", "user_properties", userProps);
    window.gtag("config", id, { anonymize_ip: true, page_type: pageType() });
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  }
  document.head.appendChild(s);
}

const text = (el: Element | null) => (el?.textContent || el?.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 80);

function section(el: Element): string {
  const s = el.closest("section, nav, footer, header, .ck");
  if (!s) return "page";
  if (s.matches("nav")) return "nav";
  if (s.matches("footer")) return "footer";
  if (s.matches("[data-intro]")) return "hero";
  return (s.id || text(s.querySelector(".caps")) || "section").toLowerCase();
}

function demoOf(el: Element): string {
  const d = el.closest("[data-demo], .reader, .mark, .read, .quiz, .qz, [data-listen]");
  if (el.closest("[data-pen]")) return "mark";
  if (el.matches("[data-size],[data-set],[data-aa]")) return "read";
  if (el.matches("[data-v],[data-s],[data-play],[data-skip],[data-voice-toggle]")) return "reader";
  if (el.matches(".opt,.qz-opt,.again,.qz-again")) return "quiz";
  return d ? (d as HTMLElement).dataset.demo || "demo" : "";
}

function wire() {
  track("landing", { ...source(), page_type: pageType(), viewport: innerWidth < 700 ? "phone" : innerWidth < 1100 ? "tablet" : "desktop" });

  document.addEventListener("click", (e) => {
    const el = (e.target as Element).closest<HTMLElement>("a,button,summary");
    if (!el || el.closest(".ck")) return;
    const label = text(el);
    const where = section(el);
    if (el.dataset.track) return track(el.dataset.track, { label, section: where });

    if (el.matches("summary")) {
      const open = !(el.parentElement as HTMLDetailsElement).open;
      if (open) track("faq_open", { question: label, section: where });
      return;
    }
    if (el.matches("button")) {
      const demo = demoOf(el);
      if (el.matches("[data-listen]")) return track("listen_click", { label, section: where });
      if (demo) {
        const value = el.dataset.size || el.dataset.set || el.dataset.pen || el.dataset.v || el.dataset.s || el.dataset.i || label;
        const action = el.dataset.size ? "text_size" : el.dataset.set ? "theme" : el.dataset.pen ? "pen" : el.dataset.v ? "voice"
          : el.dataset.s ? "speed" : "play" in el.dataset ? "play_toggle" : "skip" in el.dataset ? "skip"
          : el.matches(".opt,.qz-opt") ? "answer" : el.matches(".again,.qz-again") ? "restart" : "tap";
        return track("demo_interact", { demo, action, value: String(value).slice(0, 40), section: where });
      }
      return;
    }
    const href = el.getAttribute("href") || "";
    if (href.includes("apps.apple.com")) return track("app_store_click", { label, section: where });
    if (href.includes("#join")) return track("cta_click", { cta: "waitlist", label, section: where });
    if (href.startsWith("mailto:")) return track("email_click", { label, section: where });
    if (/^https?:/.test(href) && !href.includes(location.host)) return track("outbound_click", { link_url: href.slice(0, 200), label, section: where });
    if (href.startsWith("/")) return track("internal_click", { link_url: href, label, section: where });
  }, true);

  // Marking demo: strokes on the page.
  let marks = 0;
  document.addEventListener("pointerup", (e) => {
    if ((e.target as Element).closest?.("[data-pen]") || !(e.target as Element).closest?.(".mark, [data-demo='mark']")) return;
    if (++marks === 1 || marks === 5) track("demo_interact", { demo: "mark", action: "stroke", value: marks });
  }, true);

  // Waitlist field focus = form start.
  document.addEventListener("focusin", (e) => {
    const f = (e.target as Element).closest("form.wl");
    if (f && !(f as HTMLElement).dataset.started) { (f as HTMLElement).dataset.started = "1"; track("waitlist_start", { section: section(f) }); }
  });

  // Audio: start, 25/50/75 progress, complete.
  const name = (m: HTMLMediaElement) => (m.currentSrc || m.src).split("/").pop()?.split("?")[0] || "audio";
  document.addEventListener("play", (e) => {
    const m = e.target as HTMLMediaElement;
    if (m.dataset.tracked) return;
    m.dataset.tracked = "1";
    track("audio_start", { audio: name(m), section: section(m) });
  }, true);
  document.addEventListener("timeupdate", (e) => {
    const m = e.target as HTMLMediaElement;
    if (!m.duration || !isFinite(m.duration)) return;
    const done = Number(m.dataset.q || 0);
    const q = Math.floor((m.currentTime / m.duration) * 4);
    if (q > done && q < 4) { m.dataset.q = String(q); track("audio_progress", { audio: name(m), percent: q * 25 }); }
  }, true);
  document.addEventListener("ended", (e) => {
    const m = e.target as HTMLMediaElement;
    track("audio_complete", { audio: name(m), seconds: Math.round(m.duration || 0) });
  }, true);

  // Section views.
  const seen = new Set<string>();
  const t0 = performance.now();
  const io = new IntersectionObserver((es) => es.forEach((x) => {
    const id = section(x.target);
    if (x.isIntersecting && !seen.has(id)) { seen.add(id); track("section_view", { section: id, seconds_in: Math.round((performance.now() - t0) / 1000) }); }
  }), { threshold: 0.4 });
  document.querySelectorAll("main section").forEach((s) => io.observe(s));

  // Scroll depth.
  const depth = [25, 50, 75, 90];
  addEventListener("scroll", () => {
    const p = (scrollY + innerHeight) / document.documentElement.scrollHeight * 100;
    while (depth.length && p >= depth[0]) track("scroll_depth", { percent: depth.shift() });
  }, { passive: true });

  // Visible time milestones.
  let vis = 0;
  const steps = [10, 30, 60, 180];
  setInterval(() => {
    if (document.hidden) return;
    vis++;
    if (vis === steps[0]) { steps.shift(); track("engaged_time", { seconds: vis }); }
  }, 1000);
}

export function initAnalytics() {
  const box = document.querySelector<HTMLElement>(".ck");
  const id = box?.dataset.ga;
  if (!box || !id) return;
  source();
  const choice = localStorage.getItem(KEY);
  if (choice === "1") { load(id); wire(); }
  else if (choice !== "0") box.hidden = false;
  box.addEventListener("click", (e) => {
    const v = (e.target as HTMLElement).dataset.ck;
    if (!v) return;
    localStorage.setItem(KEY, v);
    box.hidden = true;
    if (v === "1") { load(id); wire(); }
  });
}
