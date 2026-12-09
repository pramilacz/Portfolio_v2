import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  style = {},
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} ${className}`.trim()}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
