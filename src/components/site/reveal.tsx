import { useCallback, useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

/** Scroll-reveal wrapper: observes itself and fades/slides in on first view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "figure";
}) {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const setRef = useCallback((el: HTMLElement | null) => setNode(el), []);
  const visible = useScrollReveal(node);

  return (
    <Tag
      ref={setRef}
      className={`reveal${visible ? " is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
