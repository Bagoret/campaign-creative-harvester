
import { LucideIcon } from "lucide-react";

export interface Step {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: string;
}

export const StepProgress = ({ steps, currentStep }: StepProgressProps) => {
  // Find the current step index
  const currentStepIndex = steps.findIndex(step => step.id === currentStep);
  
  return (
    <div className="mb-8">
      <div className="flex justify-between">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = index < currentStepIndex;
          
          return (
            <div key={step.id} className="flex items-center relative">
              <div 
                className={`flex flex-col items-center ${
                  isActive ? 'text-black' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center
                  ${isActive ? 'bg-[#FFF000]' : isCompleted ? 'bg-green-100' : 'bg-gray-100'}`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <span className="text-sm mt-2 font-mono">{step.title}</span>
                {step.description && (
                  <span className="text-xs text-gray-500 mt-1 text-center max-w-[120px]">
                    {step.description}
                  </span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-full h-px mx-4 mt-5 ${
                  index < currentStepIndex ? 'bg-green-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
