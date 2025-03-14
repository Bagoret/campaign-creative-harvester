
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CampaignList } from "@/components/campaigns/CampaignList";

interface AdSetConfigStepProps {
  onSelect: (campaignId: string) => void;
  selectedCampaigns: string[];
}

export const AdSetConfigStep = ({ 
  onSelect, 
  selectedCampaigns 
}: AdSetConfigStepProps) => {
  return (
    <div className="space-y-6">
      <Alert className="bg-[#FFE300] border-l-4 border-[#E6CD00]">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Targeting Guidelines</AlertTitle>
        <AlertDescription>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>• Define specific audience demographics for better reach</li>
            <li>• Consider location-based targeting for local campaigns</li>
            <li>• Use interest targeting to reach relevant audiences</li>
            <li>• Set appropriate schedule for maximum impact</li>
          </ul>
        </AlertDescription>
      </Alert>

      <div>
        <h2 className="text-lg font-mono mb-4">Select Campaigns</h2>
        <CampaignList 
          onSelect={onSelect} 
          selectedCampaigns={selectedCampaigns} 
        />
      </div>
    </div>
  );
};
