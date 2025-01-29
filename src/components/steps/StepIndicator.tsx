import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  steps: { title: string; description: string }[];
}

export const StepIndicator = ({ currentStep, steps }: StepIndicatorProps) => {
  return (
    <div className="relative">
      <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200">
        <div 
          className="h-full bg-meta-blue transition-all duration-500"
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        />
      </div>
      <div className="relative flex justify-between">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                index < currentStep 
                  ? "bg-meta-blue border-meta-blue text-white"
                  : index === currentStep
                  ? "border-meta-blue bg-white text-meta-blue"
                  : "border-gray-300 bg-white text-gray-300"
              }`}
            >
              {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
            </div>
            <div className="mt-2 text-center">
              <p className="text-sm font-medium">{step.title}</p>
              <p className="text-xs text-gray-500">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};