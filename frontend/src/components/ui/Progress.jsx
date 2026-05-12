export default function Progress({ value = 0, className = "", ...props }) {
  return (
    <div
      className={`relative h-2 w-full overflow-hidden rounded-full bg-[var(--bg-card)] ${className}`}
      {...props}
    >
      <div
        className="h-full bg-[var(--spotify-green)] transition-all duration-300 ease-in-out rounded-full"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
