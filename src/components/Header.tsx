import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
const baseUrl = import.meta.env.BASE_URL;
const mobileQuery = "(max-width: 47.9375rem)";

function subscribeToViewport(callback: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function isMobileViewport() {
  return window.matchMedia(mobileQuery).matches;
}

export default function Header() {
  const location = useLocation();
  const isMobile = useSyncExternalStore(subscribeToViewport, isMobileViewport);
  const [openFor, setOpenFor] = useState<string | null>(null);
  const isMenuOpen = isMobile && openFor === location.key;
  const menuButton = useRef<HTMLButtonElement>(null);
  const logo = useRef<HTMLAnchorElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = window.matchMedia(mobileQuery);
    function handleViewportChange(event: MediaQueryListEvent) {
      setOpenFor(null);
      if (event.matches && navigation.current?.contains(document.activeElement)) {
        menuButton.current?.focus();
      } else if (!event.matches && document.activeElement === menuButton.current) {
        logo.current?.focus();
      }
    }
    media.addEventListener("change", handleViewportChange);
    return () => media.removeEventListener("change", handleViewportChange);
  }, []);

  function closeMenu(restoreFocus = false) {
    setOpenFor(null);
    if (restoreFocus) menuButton.current?.focus();
  }

  return (
    <header
      className={`header ${isMenuOpen ? "open" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          event.preventDefault();
          closeMenu(true);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <div className="logo">
        <Link ref={logo} to="/" aria-label="Photosnap home">
          <img src={baseUrl + "assets/shared/desktop/logo.svg"} alt="" />
          <span className="contrast-label" aria-hidden="true">Photosnap</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="menu-button"
          hidden={!isMobile}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setOpenFor(isMenuOpen ? null : location.key)}
        >
          <img
            className="menu-icon"
            src={baseUrl + `assets/shared/mobile/${isMenuOpen ? "close" : "menu"}.svg`}
            alt=""
            height={20}
            width={20}
          />
          <span className="contrast-label" aria-hidden="true">{isMenuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      <nav
        ref={navigation}
        id="primary-navigation"
        className="nav"
        aria-label="Primary"
        hidden={isMobile && !isMenuOpen}
      >
        <ul className="nav-list">
          {[
            ["/stories", "Stories"],
            ["/features", "Features"],
            ["/pricing", "Pricing"],
          ].map(([path, label]) => (
            <li key={path}>
              <NavLink to={path} onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                closeMenu(isMobile && location.pathname === path);
              }}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a className={`invite-button menu ${isMenuOpen ? "open" : ""}`} role="link" aria-disabled="true" hidden={!isMenuOpen}>
          GET AN INVITE
        </a>
      </nav>
      <a className="invite-button head" role="link" aria-disabled="true" hidden={isMobile}>
        GET AN INVITE
      </a>
    </header>
  );
}
