type Props = { children: React.ReactNode; href?: string; onClick?: () => void; className?: string };

const baseClasses = "inline-flex items-center justify-center rounded-md px-5 py-3 text-button bg-purple-600 text-white transition-colors hover:bg-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300";

export function ButtonPrimary({ children, href, onClick, className = "" }: Props) {
  if (href) return <a href={href} className={`${baseClasses} ${className}`}>{children}</a>;
  return <button type="button" onClick={onClick} className={`${baseClasses} ${className}`}>{children}</button>;
}
