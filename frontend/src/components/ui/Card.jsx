export function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`rounded-2xl text-white w-full min-w-0 overflow-hidden ${className}`}
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--card-border)",
        boxShadow: "rgba(0,0,0,0.5) 0px 16px 40px, rgba(0,0,0,0.3) 0px 4px 12px",
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "", ...props }) {
  return (
    <div
      className={`flex flex-col gap-2 ${className}`}
      style={{ padding: "32px 32px 24px 32px", borderBottom: "1px solid var(--card-border)" }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "", ...props }) {
  return (
    <h3
      className={`text-lg font-bold leading-snug tracking-tight ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = "", ...props }) {
  return (
    <p
      className={`text-sm text-[var(--text-secondary)] leading-relaxed ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({ children, className = "", ...props }) {
  return (
    <div
      className={`${className}`}
      style={{ padding: "28px 32px" }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }) {
  return (
    <div
      className={`flex items-center ${className}`}
      style={{ padding: "0 32px 32px 32px" }}
      {...props}
    >
      {children}
    </div>
  );
}
