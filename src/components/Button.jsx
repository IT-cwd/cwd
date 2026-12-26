import { ArrowRight } from "lucide-react";
export function Button({ to, children, outline = false }) {
  return (
    <a className={"btn " + (outline ? "outline" : "")} href={to}>
      {children}
      <ArrowRight size={19} />
    </a>
  );
}
