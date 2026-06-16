type Props = { children: React.ReactNode; pulse?: boolean; className?: string };
export function GlowCard({ children, pulse = false, className = "" }: Props) {
  return (
    <div className={`bg-bg-card rounded-xl amber-glow ${pulse ? "animate-amber-pulse" : ""} ${className}`}>
      {children}
    </div>
  );
}
