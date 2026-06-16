type Props = { children: React.ReactNode; className?: string };
export function Eyebrow({ children, className = "" }: Props) {
  return (
    <span className={`text-caption text-text-tertiary uppercase tracking-[0.4px] ${className}`}>
      {typeof children === "string" ? children.toUpperCase() : children}
    </span>
  );
}
