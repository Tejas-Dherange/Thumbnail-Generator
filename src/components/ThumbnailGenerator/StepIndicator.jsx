"use client";
import React from "react";
import { Check } from "lucide-react";

const GOLD   = "oklch(0.879 0.169 91.605)";
const AMBER  = "oklch(0.828 0.189 84.429)";
const DEEP   = "oklch(0.681 0.162 75.834)";
const DARK   = "#0a0805";

const StepIndicator = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between relative">
        {/* Progress track */}
        <div
          className="absolute top-6 left-0 right-0 h-0.5 z-0"
          style={{ background: "oklch(0.205 0 0)" }}
        >
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{
              width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%`,
              background: `linear-gradient(to right, ${GOLD}, ${DEEP})`,
            }}
          />
        </div>

        {/* Step circles */}
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent   = stepNumber === currentStep;

          return (
            <div key={stepNumber} className="flex flex-col items-center relative z-10">
              <div
                className="w-12 h-12 rounded-full border-2 flex items-center justify-center mb-2 transition-all duration-300"
                style={
                  isCompleted
                    ? {
                        background: `linear-gradient(135deg, ${GOLD}, ${DEEP})`,
                        borderColor: GOLD,
                        color: DARK,
                      }
                    : isCurrent
                    ? {
                        background: DARK,
                        borderColor: GOLD,
                        color: GOLD,
                        boxShadow: `0 0 0 4px oklch(0.879 0.169 91.605 / 0.2)`,
                      }
                    : {
                        background: "oklch(0.205 0 0)",
                        borderColor: "oklch(0.35 0 0)",
                        color: "#a1a1a1",
                      }
                }
              >
                {isCompleted ? (
                  <Check className="h-6 w-6" />
                ) : (
                  <span className="text-sm font-semibold">{stepNumber}</span>
                )}
              </div>

              <div className="text-center">
                <div
                  className="text-sm font-medium transition-colors duration-300"
                  style={{
                    color: isCurrent ? GOLD : isCompleted ? "#d4d4d4" : "#6b7280",
                  }}
                >
                  {step.title}
                </div>
                <div
                  className="text-xs mt-1 hidden sm:block max-w-20"
                  style={{ color: "#6b7280" }}
                >
                  {step.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;
