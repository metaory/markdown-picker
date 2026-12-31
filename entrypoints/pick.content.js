import { toMd } from "@/utils/md";

const KEY = "__mdPick";

/** @param {HTMLElement} box @param {Element} el */
const place = (box, el) => {
  const r = el.getBoundingClientRect();
  Object.entries({ x: r.left, y: r.top, w: r.width, h: r.height }).map(([k, v]) =>
    box.style.setProperty(`--${k}`, `${v}px`),
  );
};

/** @param {string} text */
const toast = (text) => {
  document.getElementById("md-toast")?.remove();
  const el = Object.assign(document.createElement("div"), {
    id: "md-toast",
    role: "status",
    textContent: text,
  });
  el.addEventListener("animationend", () => el.remove(), { once: true });
  document.documentElement.append(el);
};

/** @param {EventTarget | null} t */
const asEl = (t) => (t instanceof Element ? t : t?.parentElement);

/** @param {Event} e @param {Element} box */
const fromEvent = (e, box) => {
  const el = asEl(e.target);
  if (!el || el === box) return null;
  return el;
};

export default defineContentScript({
  registration: "runtime",
  matches: [],
  main(ctx) {
    globalThis[KEY]?.();
    const ac = new AbortController();
    const { signal } = ac;
    const root = document.documentElement;
    const prevCursor = root.style.cursor;
    const box = Object.assign(document.createElement("div"), { id: "md-box" });
    const hover = { el: /** @type {Element | null} */ (null) };

    const stop = () => ac.abort();
    globalThis[KEY] = stop;
    ctx.onInvalidated(stop);

    signal.addEventListener("abort", () => {
      box.remove();
      root.style.cursor = prevCursor;
      if (globalThis[KEY] === stop) globalThis[KEY] = null;
    });

    root.append(box);
    root.style.cursor = "crosshair";

    const on = {
      mousemove: (e) => {
        const el = fromEvent(e, box);
        if (!el) return;
        hover.el = el;
        place(box, el);
      },
      scroll: () => {
        if (hover.el) place(box, hover.el);
      },
      click: async (e) => {
        const el = fromEvent(e, box);
        if (!el) return;
        e.preventDefault();
        e.stopPropagation();
        stop();
        const copied = await navigator.clipboard.writeText(toMd(el)).then(
          () => true,
          () => false,
        );
        toast(copied ? "Copied" : "Copy failed");
      },
      keydown: (e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        stop();
      },
    };

    Object.entries(on).map(([type, fn]) =>
      document.addEventListener(type, fn, { capture: true, signal }),
    );
  },
});
