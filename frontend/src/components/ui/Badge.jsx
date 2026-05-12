const variants = {
  default:
    "bg-[var(--bg-elevated)] text-white",
  secondary:
    "bg-[var(--bg-card)] text-[var(--text-secondary)]",
  destructive:
    "bg-[var(--color-negative)]/20 text-[var(--color-negative)]",
  outline:
    "border border-[var(--border-default)] text-[var(--text-secondary)]",
  success:
    "bg-[var(--spotify-green)]/20 text-[var(--spotify-green)]",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
  ...props
}) {
  return (
    <div
      className={`inline-flex items-center rounded-sm px-2 py-0.5
        text-[10.5px] font-semibold capitalize transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
