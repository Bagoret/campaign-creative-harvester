
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CampaignList } from "@/components/campaigns/CampaignList";
import { Badge } from "@/components/ui/badge";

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
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-mono">Select Campaigns</h2>
          {selectedCampaigns.length > 0 && (
            <Badge variant="outline" className="bg-[#FFF000]">
              {selectedCampaigns.length} selected
            </Badge>
          )}
        </div>
        <CampaignList 
          onSelect={onSelect} 
          selectedCampaigns={selectedCampaigns} 
        />
      </div>
    </div>
  );
};
