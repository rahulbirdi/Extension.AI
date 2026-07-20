import React from "react";

interface GenerationProgressProps {
  currentStep: number;
  statusText?: string;
}

const steps = [
  { id: 1, name: "Analyzing Intent" },
  { id: 2, name: "Writing Manifest V3" },
  { id: 3, name: "Generating Scripts" },
  { id: 4, name: "Creating Assets" },
  { id: 5, name: "Packaging ZIP" },
];

export default function GenerationProgress({
  currentStep,
  statusText = "Validating generated files...",
}: GenerationProgressProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-6">
      {/* Steps */}
      <div className="flex flex-col md:flex-row items-center gap-4 md:gap-4">
        {steps.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          const isPending = step.id > currentStep;

          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center gap-2 text-center">
                {/* Icon */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                    isCompleted
                      ? "border-green-500 bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400"
                      : isActive
                      ? "border-emerald-500 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 animate-pulse"
                      : "border-zinc-300 bg-zinc-50 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-600"
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                  ) : isActive ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-spin"
                    >
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  )}
                </div>

                {/* Label */}
                <span
                  className={`text-xs font-medium transition-all ${
                    isCompleted
                      ? "text-green-600 dark:text-green-400"
                      : isActive
                      ? "text-emerald-600 dark:text-emerald-400 font-semibold"
                      : "text-zinc-400 dark:text-zinc-600"
                  }`}
                >
                  {step.name}
                </span>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={`w-0.5 h-6 md:h-0.5 md:w-8 transition-all ${
                    step.id < currentStep
                      ? "bg-green-500"
                      : step.id === currentStep
                      ? "bg-emerald-500"
                      : "bg-zinc-300 dark:bg-zinc-700"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Status text */}
      <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
        <span>{statusText}</span>
      </div>
    </div>
  );
}
