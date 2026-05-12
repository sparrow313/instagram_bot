const variants = {
  default:
    "bg-[var(--spotify-green)] text-black hover:bg-[#18c853] hover:scale-[1.03] active:scale-[0.98]",
  secondary:
    "bg-[var(--bg-elevated)] text-white hover:bg-[var(--bg-card)] hover:scale-[1.02]",
  outline:
    "border border-[var(--border-light)] bg-transparent text-white hover:border-white hover:scale-[1.02]",
  destructive:
    "bg-[var(--color-negative)] text-white hover:brightness-110 hover:scale-[1.02]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] hover:text-white hover:bg-[var(--bg-elevated)]",
};

const sizes = {
  default: "h-12 px-7 py-2",
  sm: "h-9 px-4 text-xs",
  lg: "h-12 px-10 text-sm",
  icon: "h-10 w-10",
};

export default function Button({
  children,
  variant = "default",
  size = "default",
  className = "",
  disabled,
  ...props
}) {
  return (
    <button
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full",
        "text-sm font-bold tracking-wide",
        "transition-all duration-200 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--spotify-green)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)]",
        "disabled:pointer-events-none disabled:opacity-40",
        "cursor-pointer select-none",
        variants[variant], sizes[size], className
      ].join(" ")}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
