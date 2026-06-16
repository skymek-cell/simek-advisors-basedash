type Props = { children: React.ReactNode; className?: string };
export function CredentialChip({ children, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center bg-bg-card-elevated text-text-secondary text-caption rounded-full border border-border-neutral px-3 py-1.5 ${className}`}>
      {children}
    </span>
  );
}
