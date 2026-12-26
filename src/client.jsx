import { hydrateRoot } from "react-dom/client";
import { App } from "./app";
import "./styles/index.css";
hydrateRoot(
  document.querySelector("#root"),
  <App path={document.body.dataset.path} />,
);
