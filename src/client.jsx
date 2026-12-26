import { hydrateRoot } from "react-dom/client";
import { App } from "./app";
import "./styles/index.css";

// Mark that JS is running so reveal styles only apply after hydration.
document.documentElement.classList.add("js");

hydrateRoot(
  document.querySelector("#root"),
  <App path={document.body.dataset.path} />,
);

// Subtle reveal-on-scroll for tagged sections and grids.
const revealSelector = "[data-reveal],[data-reveal-stagger]";
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion || !("IntersectionObserver" in window)) {
  document.querySelectorAll(revealSelector).forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
  );
  const observeAll = () =>
    document.querySelectorAll(revealSelector).forEach((el) => {
      if (!el.classList.contains("in") && !el.revealing) {
        el.revealing = true;
        io.observe(el);
      }
    });
  observeAll();
  // Reveal elements added later, e.g. cards shown by a filter change.
  new MutationObserver(observeAll).observe(document.body, {
    childList: true,
    subtree: true,
  });
}

// Header shadow once the page is scrolled.
const header = document.querySelector("header");
if (header) {
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
