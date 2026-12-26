import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Grid2X2,
  X,
  ChevronRight,
  Waves,
} from "lucide-react";
import {
  services,
  primary,
  site,
  groups,
  routes,
  href,
  email,
  socialLinks,
} from "../routes";

export const fmt = (i) => String(i + 1).padStart(2, "0");
export const photo = (p) => "/img/photos/" + p + ".jpg";
export function Art({ src, label = "", style = {}, cls = "" }) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      className={"art " + cls}
      data-art={src}
      style={style}
    />
  );
}
export function Sketch({ id }) {
  const chapter = ["town", "crew", "rainfall", "office"].indexOf(id);
  const i = chapter >= 0 ? chapter : services.findIndex((s) => s.key === id);
  return (
    <Art
      src={chapter >= 0 ? "/img/chapters.jpg" : "/img/services.jpg"}
      cls="sketch"
      style={{
        backgroundSize: chapter >= 0 ? "200% 200%" : "200% 300%",
        backgroundPosition:
          (i % 2) * 100 +
          "% " +
          Math.floor(i / 2) * (chapter >= 0 ? 100 : 50) +
          "%",
      }}
    />
  );
}
export function Go({ to, children, plain = false }) {
  return (
    <a
      className={plain ? "go plain" : "go"}
      href={to.includes(":") ? to : href(to)}
    >
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
export function Marker({ children }) {
  return (
    <div className="marker">
      <Waves size={20} />
      {children}
    </div>
  );
}
export function Pair({ i, total, change }) {
  return (
    <div className="pair">
      <button
        aria-label="Previous"
        onClick={() => change((i + total - 1) % total)}
      >
        <ArrowLeft />
      </button>
      <span>
        {fmt(i)} / {total}
      </span>
      <button aria-label="Next" onClick={() => change((i + 1) % total)}>
        <ArrowRight />
      </button>
    </div>
  );
}
export function Directory({ visual = false }) {
  const [q, search] = useState("");
  const matches = Object.entries(groups)
    .map(([name, items]) => [
      name,
      Object.entries(items).filter(([k, v]) =>
        (v + " " + name + " " + k)
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
      ),
    ])
    .filter(([, items]) => items.length);
  return (
    <div className="directory">
      {visual && !q && (
        <div className="thumbnails">
          {Object.entries({
            company: "town",
            solutions: "supply",
            projects: "site",
            careers: "crew",
            insights: "rainfall",
            contact: "office",
          }).map(([name, id]) => (
            <a href={href(name)} key={name}>
              <Sketch id={id} />
              <h3>
                {site[name]} <ArrowUpRight />
              </h3>
            </a>
          ))}
        </div>
      )}
      <input
        type="search"
        aria-label="Find a page"
        placeholder="Search services, places and pages"
        value={q}
        onChange={(e) => search(e.target.value)}
      />
      {matches.map(([name, items]) => (
        <section key={name}>
          <h3>{name}</h3>
          <div>
            {items.map(([k, v]) => (
              <a href={href(k)} key={k}>
                {v}
                <ChevronRight size={16} />
              </a>
            ))}
          </div>
        </section>
      ))}
      {!matches.length && <p>No matching pages. Try another term.</p>}
    </div>
  );
}
export function Shell({ page, children }) {
  const dlg = useRef();
  return (
    <>
      <header>
        <div className="frame mast">
          <a href={href("index")} aria-label="CWD home">
            <Art
              src="/img/brand/cwd-logo.jpg"
              cls="brand"
              label="Clear Water Dynamics"
            />
          </a>
          <nav>
            {Object.entries(primary).map(([k, v]) => (
              <a
                key={k}
                href={href(k)}
                aria-current={
                  page === k || page.startsWith(k.slice(0, -1) + "-")
                    ? "page"
                    : undefined
                }
              >
                {v}
              </a>
            ))}
          </nav>
          <Go to="contact">Contact us</Go>
          <button
            aria-label="Browse all pages"
            title="All pages"
            className="browse"
            onClick={() => dlg.current.showModal()}
          >
            <Grid2X2 />
            <span>All pages</span>
          </button>
        </div>
      </header>
      <dialog className="drawer" ref={dlg} aria-label="Site navigation">
        <div className="line">
          <h2>All pages</h2>
          <button
            aria-label="Close navigation"
            onClick={() => dlg.current.close()}
          >
            <X />
          </button>
        </div>
        <Directory />
      </dialog>
      <main>{children}</main>
      <footer>
        <div className="frame">
          <div className="line">
            <div>
              <small>Bengaluru · India</small>
              <h2>Clear Water Dynamics</h2>
            </div>
            <a href={"mailto:" + email}>
              {email} <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="foot">
            {[
              "company",
              "careers",
              "contact",
              "portal",
              "networks",
              "brochure",
              "presentation",
              "directory",
            ].map((k) => (
              <a key={k} href={href(k)}>
                {site[k]}
              </a>
            ))}
          </div>
          <div className="line">
            <span>© Clear Water Dynamics</span>
            <div className="foot">
              {Object.entries(socialLinks).map(([name, link]) => (
                <a key={name} href={link}>
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
export function Next({ to, title }) {
  return (
    <a className="next" href={href(to)}>
      <div className="frame line">
        <div>
          <small>{title}</small>
          <h2>{routes[to]}</h2>
        </div>
        <ArrowRight size={38} />
      </div>
    </a>
  );
}
export function WorkRows({ items }) {
  return (
    <div className="workrows">
      {items.map((p) => (
        <a key={p.slug} href={href("project-" + p.slug)}>
          <small>{p.id}</small>
          <div>
            <h3>{p.short_title}</h3>
            <p>
              {p.where}
              {p.ongoing ? " · Ongoing" : ""}
            </p>
          </div>
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
