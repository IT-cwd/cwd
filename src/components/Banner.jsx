import { img } from "../config/site";
export function Banner({ tag, title, pic = "river-basin", children }) {
  return (
    <div
      className="banner"
      style={{ backgroundImage: "url(" + img(pic) + ")" }}
    >
      <div className="wrap">
        <div className="label">{tag}</div>
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}
