export default function Input({ className = "", type = "text", ...props }) {
  return (
    <input
      type={type}
      className={[
        "flex w-full rounded-xl",
        "bg-[var(--bg-elevated)] text-white text-sm",
        "placeholder:text-[var(--text-secondary)]",
        "focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "transition-all duration-200",
        className
      ].join(" ")}
      style={{
        padding: "14px 16px",
        border: "1.5px solid var(--border-default)",
      }}
      onFocus={(e) => {
        e.currentTarget.style.border = "1.5px solid var(--spotify-green)";
        e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,215,96,0.15)";
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        e.currentTarget.style.border = "1.5px solid var(--border-default)";
        e.currentTarget.style.boxShadow = "none";
        props.onBlur?.(e);
      }}
      {...props}
    />
  );
}
