// Match the existing public bookmarks while allowing the flat offline export.
export function webPath(key) {
  if (key === "index") return "/";
  return "/" + key.replace(/^(solution|project|insight)-/, "$1s/") + "/";
}
export function aliases(key) {
  const names = {
    company: "about",
    insights: "blog",
    directory: "pages",
    portal: "customer-portal",
  };
  const links = ["/" + key + ".html"];
  if (names[key]) links.push("/" + names[key] + "/");
  if (key.startsWith("insight-")) links.push("/blog/" + key.slice(8) + "/");
  if (key === "presentation") links.push("/deck.html");
  if (key === "projects") links.push("/atlas.html");
  return links;
}
export function filePath(path) {
  return path.slice(1) + (path.endsWith("/") ? "index.html" : "");
}
