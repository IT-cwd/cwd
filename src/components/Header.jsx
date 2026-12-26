import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, url } from "../config/site";
import { services } from "../content/solutions.json";
import { Logo } from "./Logo";

function Navigation({ page, mobile = false }) {
  return (
    <nav
      className={mobile ? "mobile-links" : "desktop-links"}
      aria-label="Main"
    >
      {Object.entries(nav)
        .filter(([key]) => key !== "contact")
        .map(([key, label]) => (
          <div
            key={key}
            className={page === key ? "nav-item active" : "nav-item"}
          >
            {(!mobile || key !== "solutions") && (
              <a
                href={url(key)}
                aria-current={page === key ? "location" : undefined}
              >
                {label}
              </a>
            )}
            {key === "solutions" && (
              <details className="solutions-menu">
                <summary aria-label={mobile ? undefined : "Solution menu"}>
                  {mobile && label}
                  <ChevronDown size={mobile ? 19 : 16} aria-hidden="true" />
                </summary>
                <div className="solution-links">
                  {mobile && <a href={url(key)}>All solutions</a>}
                  {services.map(({ key, name }) => (
                    <a key={key} href={url("solutions/" + key)}>
                      {name}
                    </a>
                  ))}
                </div>
              </details>
            )}
          </div>
        ))}
    </nav>
  );
}

export function Header({ page }) {
  const header = useRef(null);
  useEffect(() => {
    const element = header.current;
    const menu = element.querySelector(".mobile-menu");
    const close = () => {
      element.querySelectorAll("details[open]").forEach((item) => {
        item.open = false;
      });
    };
    const outside = (event) => {
      if (!element.contains(event.target)) close();
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      const current =
        element.querySelector(".solutions-menu[open]") || (menu.open && menu);
      if (current) {
        current.open = false;
        current.querySelector("summary").focus();
      }
    };
    const resetSubmenu = () => {
      if (!menu.open) menu.querySelector(".solutions-menu").open = false;
    };
    const breakpoint = window.matchMedia("(max-width: 960px)");
    breakpoint.addEventListener("change", close);
    menu.addEventListener("toggle", resetSubmenu);
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    // Do not close a menu opened while the rest of the page is still loading.
    const onRestore = (event) => {
      if (event.persisted) close();
    };
    window.addEventListener("pageshow", onRestore);
    return () => {
      breakpoint.removeEventListener("change", close);
      menu.removeEventListener("toggle", resetSubmenu);
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("pageshow", onRestore);
    };
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap bar">
        <Logo />
        <Navigation page={page} />
        <a className="btn contact" href="/contact/">
          Contact Us <ArrowUpRight size={18} />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Navigation menu" className="mobile">
            <Menu className="menu-icon" aria-hidden="true" />
            <X className="close-icon" aria-hidden="true" />
          </summary>
          <Navigation page={page} mobile />
        </details>
      </div>
    </header>
  );
}
