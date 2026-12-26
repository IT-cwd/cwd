import { useEffect, useRef } from "react";

export function ProjectMap() {
  const frame = useRef(null);
  useEffect(() => {
    const resize = (event) => {
      const element = frame.current;
      if (
        !element ||
        event.source !== element.contentWindow ||
        event.data?.type !== "cwd-map-height"
      )
        return;
      const height = event.data.height;
      if (Number.isFinite(height) && height > 250 && height < 5000)
        element.style.height = height + "px";
    };
    window.addEventListener("message", resize);
    frame.current.contentWindow?.postMessage("cwd-map-measure", "*");
    return () => window.removeEventListener("message", resize);
  }, []);
  return (
    <iframe
      ref={frame}
      id="atlas"
      title="Interactive map of CWD projects in India"
      src="/atlas.html"
    />
  );
}
