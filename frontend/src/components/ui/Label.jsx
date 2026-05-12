export default function Label({ children, className = "", ...props }) {
  return (
    <label
      className={`block text-[13px] font-semibold text-[var(--text-bright)] leading-none tracking-wide uppercase ${className}`}
      {...props}
    >
      {children}
    </label>
  );
}
