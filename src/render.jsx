import { renderToString } from "react-dom/server";
import { App } from "./app";
import { routes } from "./routes";
export const pages = Object.entries(routes).map(([page, title]) => ({
  page,
  title,
  markup: renderToString(<App page={page} />),
}));
