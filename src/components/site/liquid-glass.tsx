import { useEffect, useState, type RefObject } from "react";

/**
 * Liquid Glass refraction for the navbar capsule.
 *
 * Real optical refraction of the page backdrop (not of the nav's own
 * contents) via SVG `backdrop-filter: url(#…)`: a canvas-generated signed
 * distance field map of the rounded capsule drives three `feDisplacementMap`
 * passes at slightly different scales (R/G/B), so background features bend
 * near the rim like light through convex glass, with a whisper of chromatic
 * aberration. Browsers without SVG backdrop filters (Safari/Firefox) keep
 * the frosted-glass CSS fallback in styles.css.
 */

export type DisplacementMap = {
  url: string;
  /** Image width including padding. */
  width: number;
  height: number;
  /** Padding (px) around the element that the map extends to. */
  pad: number;
};

/** Displacement scale the SDF map is encoded for (mid channel). */
const MAP_SCALE = 40;
/** Channel scales: the spread between them is the chromatic aberration. */
const CHANNEL_SCALES = { r: 42, g: 40, b: 38 } as const;
const MAP_PAD = 28;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Rounded-rectangle signed distance field (negative inside). */
function roundedRectSdf(
  x: number,
  y: number,
  cx: number,
  cy: number,
  halfX: number,
  halfY: number,
  radius: number,
) {
  const qx = Math.abs(x - cx) - halfX;
  const qy = Math.abs(y - cy) - halfY;
  const ax = Math.max(qx, 0);
  const ay = Math.max(qy, 0);
  return Math.hypot(ax, ay) + Math.min(Math.max(qx, qy), 0) - radius;
}

/**
 * Builds a displacement map: R/G encode the refraction offset vector
 * (128 = neutral). Displacement peaks in a band at the rim and falls to a
 * gentle lens magnification toward the centre; the map is padded so rim
 * pixels can sample the backdrop just outside the element.
 */
function buildDisplacementMap(width: number, height: number, radius: number): DisplacementMap {
  const pad = MAP_PAD;
  const w = Math.round(width) + pad * 2;
  const h = Math.round(height) + pad * 2;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { url: "", width: w, height: h, pad };

  const image = ctx.createImageData(w, h);
  const data = image.data;
  const cx = w / 2;
  const cy = h / 2;
  const halfX = Math.max(0, width / 2 - radius);
  const halfY = Math.max(0, height / 2 - radius);
  const sdf = (x: number, y: number) => roundedRectSdf(x, y, cx, cy, halfX, halfY, radius);

  const band = clamp(radius * 0.75, 16, 26);
  const maxOffset = 6.5;
  const eps = 1.5;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dist = sdf(x, y);
      const inside = -dist;
      const u = clamp(inside / band, 0, 1);
      // Smoothstep falloff: full bend at the rim, zero past the band.
      const fall = 1 - u * u * (3 - 2 * u);
      const magnitude = maxOffset * Math.pow(fall, 1.35);

      // Outward surface normal from the SDF gradient.
      let gx = sdf(x + eps, y) - sdf(x - eps, y);
      let gy = sdf(x, y + eps) - sdf(x, y - eps);
      const len = Math.hypot(gx, gy);
      if (len > 1e-6) {
        gx /= len;
        gy /= len;
      } else {
        gx = 0;
        gy = 0;
      }

      // Sample outward at the rim (convex lens compression); a faint
      // magnification everywhere else keeps the centre optically alive.
      const offsetX = clamp(gx * magnitude + (x - cx) * 0.004, -19, 19);
      const offsetY = clamp(gy * magnitude + (y - cy) * 0.004, -19, 19);

      const i = (y * w + x) * 4;
      data[i] = clamp(Math.round((0.5 + offsetX / MAP_SCALE) * 255), 0, 255);
      data[i + 1] = clamp(Math.round((0.5 + offsetY / MAP_SCALE) * 255), 0, 255);
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  return { url: canvas.toDataURL("image/png"), width: w, height: h, pad };
}

/** True when the browser can refract the backdrop through an SVG filter. */
export function useBackdropRefractionSupport() {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return;
    let ok = false;
    try {
      ok = CSS.supports("backdrop-filter", "url(#liquid-glass-probe)");
    } catch {
      ok = false;
    }
    if (!ok) {
      const probe = document.createElement("div");
      probe.style.backdropFilter = "url(#liquid-glass-probe)";
      ok = probe.style.backdropFilter.includes("url(");
    }
    setSupported(ok);
  }, []);

  return supported;
}

/**
 * Generates (and regenerates on resize) the displacement map for an element.
 * `radius` is CSS px, or "pill" for a fully rounded capsule end.
 */
export function useDisplacementMap(
  ref: RefObject<HTMLElement | null>,
  radius: number | "pill",
  enabled = true,
): DisplacementMap | null {
  const [map, setMap] = useState<DisplacementMap | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let timer = 0;
    let disposed = false;

    const generate = () => {
      if (disposed) return;
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (!width || !height) return;
      const r = radius === "pill" ? height / 2 : Math.min(radius, height / 2, width / 2);
      const next = buildDisplacementMap(width, height, r);
      if (!next.url) return;
      setMap((prev) =>
        prev && prev.width === next.width && prev.height === next.height && prev.url === next.url
          ? prev
          : next,
      );
    };

    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        raf = requestAnimationFrame(generate);
      }, 90);
    };

    generate();
    const observer = new ResizeObserver(schedule);
    observer.observe(el);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [ref, radius, enabled]);

  return map;
}

const CHANNEL_EXTRACT = {
  r: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  g: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  b: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
} as const;

/**
 * One SVG filter: displaces the backdrop three times (per channel scale)
 * and recombines, giving edge refraction with sparing chromatic dispersion.
 */
export function LiquidGlassFilter({ id, map }: { id: string; map: DisplacementMap | null }) {
  return (
    <filter id={id} x="-4%" y="-40%" width="108%" height="180%" colorInterpolationFilters="sRGB">
      <feImage
        href={map?.url}
        x={map ? -map.pad : 0}
        y={map ? -map.pad : 0}
        width={map?.width}
        height={map?.height}
        preserveAspectRatio="none"
        result="lg-map"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="lg-map"
        scale={CHANNEL_SCALES.r}
        xChannelSelector="R"
        yChannelSelector="G"
        result="lg-disp-r"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="lg-map"
        scale={CHANNEL_SCALES.g}
        xChannelSelector="R"
        yChannelSelector="G"
        result="lg-disp-g"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="lg-map"
        scale={CHANNEL_SCALES.b}
        xChannelSelector="R"
        yChannelSelector="G"
        result="lg-disp-b"
      />
      <feColorMatrix in="lg-disp-r" type="matrix" values={CHANNEL_EXTRACT.r} result="lg-r" />
      <feColorMatrix in="lg-disp-g" type="matrix" values={CHANNEL_EXTRACT.g} result="lg-g" />
      <feColorMatrix in="lg-disp-b" type="matrix" values={CHANNEL_EXTRACT.b} result="lg-b" />
      <feComposite
        in="lg-r"
        in2="lg-g"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="1"
        k4="0"
        result="lg-rg"
      />
      <feComposite in="lg-rg" in2="lg-b" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
    </filter>
  );
}

/**
 * The refracting backdrop layer. With SVG-filter support it bends the real
 * page behind the capsule; otherwise the CSS frosted fallback applies.
 * `dense` (scrolled) adds a touch more saturation/blur for legibility.
 */
export function LiquidRefractor({
  filterId,
  refract,
  dense = false,
}: {
  filterId: string;
  refract: boolean;
  dense?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="liquid-glass__refractor"
      style={
        refract
          ? {
              backdropFilter: dense
                ? `url(#${filterId}) saturate(1.5) brightness(1.06) blur(0.2px)`
                : `url(#${filterId}) saturate(1.35) brightness(1.05) blur(0.75px)`,
            }
          : undefined
      }
    />
  );
}

/** Decorative optical layers (tint, specular sweep, Fresnel rim) — see styles.css. */
export function LiquidGlassLayers() {
  return (
    <>
      <div aria-hidden="true" className="liquid-glass__tint" />
      <div aria-hidden="true" className="liquid-glass__specular" />
      <div aria-hidden="true" className="liquid-glass__rim" />
    </>
  );
}
