type Variant = "win" | "warn" | "loss";
type Props = { children: React.ReactNode; variant: Variant; live?: boolean; className?: string };

const variantClasses: Record<Variant, string> = {
  win: "text-green-500 bg-green-500/10 border-green-500/30",
  warn: "text-yellow-300 bg-yellow-500/10 border-yellow-500/30",
  loss: "text-red-400 bg-red-400/10 border-red-400/30",
};

export function StatusPill({ children, variant, live = false, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-body-sm rounded-sm border px-2 py-0.5 ${variantClasses[variant]} ${className}`}>
      {live && <span className="inline-block w-1.5 h-1.5 rounded-full bg-current animate-live-pulse" aria-hidden />}
      {children}
    </span>
  );
}
