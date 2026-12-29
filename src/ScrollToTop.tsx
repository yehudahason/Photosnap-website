import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/stories": "Stories",
  "/features": "Features",
  "/pricing": "Pricing",
};

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = `${pageTitles[pathname] ?? "Page"} | Photosnap`;
    if (previousPath.current !== pathname) {
      document.getElementById("page-title")?.focus({ preventScroll: true });
    }
    previousPath.current = pathname;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
