import { ArrowUpRight } from "lucide-react";

export function Card({ title, sub, pic, to, children }) {
  return (
    <a href={to} className="card">
      <img loading="lazy" alt="" src={pic} />
      <div>
        <small>{sub}</small>
        <h3>
          {title}
          <ArrowUpRight />
        </h3>
        {children}
      </div>
    </a>
  );
}
