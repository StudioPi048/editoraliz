import { bookPath } from "@/lib/book-sharing";
import { type MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { readCatalogOrigin, type CatalogOrigin } from "@/lib/catalog-navigation";

export function useCatalogNavigation() {
  const location = useLocation(), navigate = useNavigate();
  const inherited = readCatalogOrigin(location.state);
  const openBook = (event: MouseEvent<HTMLAnchorElement>, id: string, focusId: string, snapshot?: CatalogOrigin) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const origin = location.pathname === "/" ? snapshot ?? {
      url: `${location.pathname}${location.search}${location.hash || "#catalogo"}`,
      focusId,
      scrollY: window.scrollY,
    } : inherited;
    if (origin && location.pathname === "/") {
      // Persist the source entry for native Back, without adding another history entry.
      window.history.replaceState({ ...window.history.state, usr: { ...location.state, catalogRestore: origin } }, "");
    }
    navigate(bookPath(id), { state: origin ? { catalogOrigin: origin } : null });
  };
  return { openBook, origin: inherited };
}