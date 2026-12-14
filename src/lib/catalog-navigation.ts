export interface CatalogOrigin {
  url: string;
  focusId: string;
  scrollY: number;
}

export function readCatalogOrigin(state: unknown): CatalogOrigin | undefined {
  const origin = (state as { catalogOrigin?: CatalogOrigin } | null)?.catalogOrigin;
  if (!origin || typeof origin.url !== "string" || typeof origin.focusId !== "string" || !Number.isFinite(origin.scrollY)) return undefined;
  try {
    const url = new URL(origin.url, "https://editoraliz.lovable.app");
    return url.origin === "https://editoraliz.lovable.app" && url.pathname === "/" ? origin : undefined;
  } catch { return undefined; }
}

export function catalogAnchor(search: string, hash: string) {
  return { pathname: "/", search, hash };
}

export function updateCatalogUrl(search: string, hash: string, key?: string, value?: string) {
  const params = new URLSearchParams(search);
  if (key) value ? params.set(key, value) : params.delete(key);
  else ["q", "tema", "ordem", "formato"].forEach(field => params.delete(field));
  return { pathname: "/", search: params.toString() ? `?${params}` : "", hash };
}