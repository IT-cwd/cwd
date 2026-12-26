import { hero } from "../content/company.json";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, ArrowLeft, ArrowDown } from "lucide-react";
import { img, url } from "../config/site";
import { services } from "../content/solutions.json";
import { Button } from "./Button";

export function Hero() {
  const [n, set] = useState(0),
    { key, name, pic, copy } = services[Math.max(0, n - 1)];
  const count = services.length + 1;
  const move = (i) => set((n + i + count) % count);
  return (
    <section
      className={n ? "hero" : "hero hero-intro"}
      style={{ backgroundImage: "url(" + img(n ? pic : hero.photo) + ")" }}
      aria-label="Featured solutions"
    >
      <svg className="contours" viewBox="0 0 700 340" aria-hidden="true">
        {Array.from({ length: 25 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 10} 360 C 170 ${225 + i * 6} 370 ${360 - i * 6} 445 ${180 + i * 4} S 610 ${120 + i * 5} 740 ${8 + i * 6}`}
          />
        ))}
      </svg>
      <div className="wrap cover">
        <div aria-live="polite">
          <div className="label">
            {n ? "Water engineering solutions" : hero.label}
          </div>
          <h1 className={n ? "serviceTitle" : ""}>
            {n ? (
              name
            ) : (
              <>
                {hero.firstLine} <br />
                {hero.secondLine} <span>{hero.highlight}</span>
              </>
            )}
          </h1>
          <p>{n ? copy : hero.description}</p>
          <div className="actions">
            <Button to={n ? url("solutions/" + key) : "/solutions/"}>
              {n ? "Explore Solution" : "Explore Solutions"}
            </Button>
            <a className="btn outline" href="/contact/">
              Contact Us <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
        <div className="controls">
          <button onClick={() => move(-1)} aria-label="Previous slide">
            <ArrowLeft />
          </button>
          <button onClick={() => move(1)} aria-label="Next slide">
            <ArrowRight />
          </button>
          <strong>{String(n + 1).padStart(2, "0")}</strong>
          <div className="track">
            <i style={{ width: ((n + 1) * 100) / count + "%" }} />
          </div>
          {String(count).padStart(2, "0")}
          <a href="#overview">
            Scroll to explore <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
