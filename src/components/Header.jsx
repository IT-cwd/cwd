import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, url } from "../config/site";
import { services } from "../content/solutions.json";
import { Logo } from "./Logo";

export function Header({ page }) {
  const [open, set] = useState(false),
    [drop, toggle] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (
        e.key === "Escape" ||
        (e.type === "click" && !e.target.closest("header"))
      ) {
        set(false);
        toggle(false);
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <Logo />
        <nav className={open ? "open" : ""}>
          {Object.entries(nav)
            .filter(([key]) => key !== "contact")
            .map(([k, v]) => (
              <div key={k} className={page === k ? "active" : ""}>
                <a href={url(k)}>{v}</a>
                {k === "solutions" && (
                  <>
                    <button
                      aria-label="Solution menu"
                      aria-expanded={drop}
                      onClick={() => toggle(!drop)}
                    >
                      <ChevronDown size={15} />
                    </button>
                    {drop && (
                      <aside>
                        {services.map(({ key, name }) => (
                          <a key={key} href={url("solutions/" + key)}>
                            {name}
                          </a>
                        ))}
                      </aside>
                    )}
                  </>
                )}
              </div>
            ))}
        </nav>
        <a className="btn contact" href="/contact/">
          Contact Us <ArrowUpRight size={18} />
        </a>
        <button
          aria-label="Navigation menu"
          aria-expanded={open}
          className="mobile"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
