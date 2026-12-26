import { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

import { clients, quotes } from "../content/clients.json";
export function Clients() {
  const [n, set] = useState(0);
  return (
    <section className="wrap block">
      <div className="row">
        <h2>Our clients</h2>
        <div className="actions">
          {[-1, 1].map((i) => (
            <button
              className="round"
              key={i}
              aria-label={i < 0 ? "Previous clients" : "Next clients"}
              onClick={() => set((n + i + clients.length) % clients.length)}
            >
              {i < 0 ? <ArrowLeft /> : <ArrowRight />}
            </button>
          ))}
        </div>
      </div>
      <div className="logos">
        {Array.from(
          { length: Math.min(5, clients.length) },
          (_, i) => (i + n) % clients.length,
        ).map((x) => (
          <img key={x} src={clients[x].logo} alt={clients[x].name} />
        ))}
      </div>
      <blockquote data-reveal>
        “{quotes[n % quotes.length].text}”
        <small>{quotes[n % quotes.length].author}</small>
      </blockquote>
    </section>
  );
}
