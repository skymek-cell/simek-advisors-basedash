type Props = {
  label: string;
  headline: string;
  body: React.ReactNode;
  className?: string;
};
export function DashboardTile({ label, headline, body, className = "" }: Props) {
  return (
    <article className={`flex flex-col gap-4 bg-bg-card border border-border-neutral rounded-lg p-5 ${className}`}>
      <div className="flex-1 min-h-0">{body}</div>
      <div className="flex flex-col gap-2 pt-2 border-t border-border-neutral">
        <h3 className="text-title-lg text-text-primary">{headline}</h3>
        <span className="text-caption text-text-tertiary uppercase tracking-[0.4px]">{label}</span>
      </div>
    </article>
  );
}
