import { Check } from "lucide-react";

const steps = [
  { label: "Main Login" },
  { label: "Fetch Followers" },
  { label: "New Account" },
  { label: "Automation" },
];

export default function StepIndicator({ currentStep }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, i) => {
          const stepNum = i + 1;
          const isActive = stepNum === currentStep;
          const isCompleted = stepNum < currentStep;

          return (
            <div key={i} className="flex items-center flex-1">
              {/* Circle + label */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold transition-all duration-300 shrink-0
                    ${
                      isCompleted
                        ? "bg-[var(--spotify-green)] text-black"
                        : isActive
                          ? "bg-[var(--bg-elevated)] text-white"
                          : "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                    }`}
                  style={
                    isActive
                      ? {
                          outline: "2px solid var(--spotify-green)",
                          outlineOffset: "3px",
                          filter: "drop-shadow(0 0 8px rgba(30,215,96,0.6))",
                        }
                      : isCompleted
                        ? { filter: "drop-shadow(0 0 4px rgba(30,215,96,0.3))" }
                        : {}
                  }
                >
                  {isCompleted ? <Check size={16} /> : stepNum}
                </div>

                {/* Label — always visible */}
                <span
                  className={`text-[11px] sm:text-[12px] font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : isCompleted
                        ? "text-[var(--spotify-green)]"
                        : "text-[var(--text-secondary)]"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector — stretches between steps */}
              {i < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 sm:mx-3 rounded-full transition-all duration-300 mb-5 ${
                    isCompleted
                      ? "bg-[var(--spotify-green)]"
                      : "bg-[var(--border-default)]"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
