"use client";
import React from "react";
import { Check, Circle } from "lucide-react";

const StepIndicator = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-700 z-0">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          />
        </div>

        {/* Step Circles */}
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          
          return (
            <div key={stepNumber} className="flex flex-col items-center relative z-10">
              <div
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center mb-2 transition-all duration-300 ${
                  isCompleted
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 border-purple-500 text-white"
                    : isCurrent
                    ? "bg-background border-purple-500 text-purple-400 ring-4 ring-purple-500/20"
                    : "bg-background border-gray-600 text-gray-400"
                }`}
              >
                {isCompleted ? (
                  <Check className="h-6 w-6" />
                ) : (
                  <span className="text-sm font-semibold">{stepNumber}</span>
                )}
              </div>
              
              <div className="text-center">
                <div
                  className={`text-sm font-medium transition-colors duration-300 ${
                    isCurrent ? "text-purple-400" : isCompleted ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {step.title}
                </div>
                <div className="text-xs text-gray-500 mt-1 hidden sm:block max-w-20">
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
