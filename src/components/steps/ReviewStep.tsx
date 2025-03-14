
import { Preview } from "@/components/preview/Preview";

interface CampaignSettings {
  name: string;
  objective: string;
  budgetType: string;
  budgetAmount: string;
  cboEnabled: boolean;
}

interface ReviewStepProps {
  campaignSettings: CampaignSettings;
  files: File[];
  campaignIds: string[];
}

export const ReviewStep = ({ 
  campaignSettings, 
  files, 
  campaignIds 
}: ReviewStepProps) => {
  return (
    <div className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-medium mb-3">Campaign Details</h3>
        <div className="grid gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Name:</span>
            <span>{campaignSettings.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Objective:</span>
            <span>{campaignSettings.objective}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Budget:</span>
            <span>{campaignSettings.budgetType} - ${campaignSettings.budgetAmount}</span>
          </div>
        </div>
      </div>
      <Preview 
        files={files} 
        campaignIds={campaignIds}
      />
    </div>
  );
};
