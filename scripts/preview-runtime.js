// The offline build places all pages alongside the assets so file URLs work without a server.
import * as runtime from "react/jsx-runtime";
export const Fragment = runtime.Fragment;
function local(value) {
  if (!value?.startsWith("/")) return value;
  return value.endsWith("/")
    ? (value.slice(1, -1).replaceAll("/", "-") || "index") + ".html"
    : value.slice(1);
}
function wrap(render) {
  return (type, props, key) => {
    if (typeof type === "string") {
      props = { ...props };
      for (const attr of ["href", "src"])
        if (props[attr]) props[attr] = local(props[attr]);
      if (props.style?.backgroundImage)
        props.style = {
          ...props.style,
          backgroundImage: props.style.backgroundImage.replace("url(/", "url("),
        };
    }
    return render(type, props, key);
  };
}
export const jsx = wrap(runtime.jsx);
export const jsxs = wrap(runtime.jsxs);
