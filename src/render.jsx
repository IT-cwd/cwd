import { renderToString, renderToStaticMarkup } from "react-dom/server";
import { App } from "./app";
import { routes } from "./routes";
import { links } from "./config/site";

function renderPage(path, title) {
  const head = renderToStaticMarkup(
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>{title + " | Clear Water Dynamics"}</title>
      <meta
        name="description"
        content={
          title +
          " at Clear Water Dynamics, Bengaluru. Water resources engineering, hydraulic modelling, flood resilience and infrastructure design."
        }
      />
      <link rel="stylesheet" href="/site.css" />
      <link
        rel="icon"
        type="image/png"
        sizes="24x24"
        href="/img/brand/cwd-favicon.png"
      />
    </head>,
  );
  const script = renderToStaticMarkup(<script defer src="/site.js" />);
  return `<!DOCTYPE html><html lang="en">${head}<body data-path="${path}"><div id="root">${renderToString(<App path={path} />)}</div>${script}</body></html>`;
}
export const pages = Object.fromEntries(
  Object.entries(routes).map(([path, title]) => [
    path,
    renderPage(path, title),
  ]),
);

// Keep both employee bookmarks working without adding them to public navigation.
const redirect =
  "<!doctype html>" +
  renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link
          rel="icon"
          type="image/png"
          sizes="24x24"
          href="/img/brand/cwd-favicon.png"
        />
        <meta httpEquiv="refresh" content={"0;url=" + links.employee} />
        <meta name="robots" content="noindex" />
        <title>Clear Water Dynamics ERP</title>
      </head>
      <body>
        <a href={links.employee}>Continue to ERP</a>
      </body>
    </html>,
  );
pages.access = redirect;
pages["employee-login"] = redirect;
