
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
  return (
    <div className="mb-8">
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div 
              className={`flex flex-col items-center ${
                currentStep === step.id ? 'text-black' : 'text-gray-400'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center
                ${currentStep === step.id ? 'bg-[#FFF000]' : 'bg-gray-100'}`}>
                <step.icon className="w-5 h-5" />
              </div>
              <span className="text-sm mt-2 font-mono">{step.title}</span>
            </div>
            {index < steps.length - 1 && (
              <div className="w-full h-px bg-gray-200 mx-4 mt-5" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
