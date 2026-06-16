type Props = { children: React.ReactNode; pulse?: boolean; className?: string };
export function GlowCard({ children, pulse = false, className = "" }: Props) {
  return (
    <div className={`bg-bg-card rounded-xl purple-glow ${pulse ? "animate-purple-pulse" : ""} ${className}`}>
      {children}
    </div>
  );
}
