import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  steps: { title: string; description: string }[];
}

export const StepIndicator = ({ currentStep, steps }: StepIndicatorProps) => {
  return (
    <div className="relative p-6 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 mx-6">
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
                  ? "bg-meta-blue border-meta-blue text-white shadow-[2px_2px_0px_0px_rgba(255,240,0,1)]"
                  : index === currentStep
                  ? "border-meta-blue bg-white text-meta-blue shadow-[2px_2px_0px_0px_rgba(255,240,0,1)]"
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