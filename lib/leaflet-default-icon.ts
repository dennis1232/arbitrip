import L from "leaflet";

const LEAFLET_CDN =
  "https://unpkg.com/leaflet@1.9.4/dist/images";

let fixed = false;

/**
 * Webpack/Next omit Leaflet's default marker asset paths, so the browser requests
 * site-relative URLs like /marker-icon-2x.png (404). Point icons at absolute CDN URLs.
 * Call synchronously before rendering any <Marker /> (not only in useEffect).
 */
export function ensureLeafletDefaultIcon(): void {
  if (fixed || typeof window === "undefined") return;
  fixed = true;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconUrl: `${LEAFLET_CDN}/marker-icon.png`,
    iconRetinaUrl: `${LEAFLET_CDN}/marker-icon-2x.png`,
    shadowUrl: `${LEAFLET_CDN}/marker-shadow.png`,
  });
}
