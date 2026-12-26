import { steps } from "../content/company.json";
export function Why() {
  return (
    <section className="tint">
      <div className="wrap block">
        <div className="label">Why CWD</div>
        <h2>From field survey to construction drawing</h2>
        <div className="grid" data-reveal-stagger>
          {steps.map(({ number, title, text }) => (
            <div key={number}>
              <b className="blue">{number}</b>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
