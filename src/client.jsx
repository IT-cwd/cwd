import { hydrateRoot } from "react-dom/client";
import { App } from "./app";
hydrateRoot(
  document.getElementById("cwd"),
  <App page={document.body.dataset.page} />,
);
