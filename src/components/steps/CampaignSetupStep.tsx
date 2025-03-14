
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface CampaignSettings {
  name: string;
  objective: string;
  budgetType: string;
  budgetAmount: string;
  cboEnabled: boolean;
}

interface CampaignSetupStepProps {
  campaignSettings: CampaignSettings;
  setCampaignSettings: (settings: CampaignSettings) => void;
}

export const CampaignSetupStep = ({ 
  campaignSettings, 
  setCampaignSettings 
}: CampaignSetupStepProps) => {
  return (
    <div className="space-y-6">
      <Alert className="bg-[#FFE300] border-l-4 border-[#E6CD00]">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Important Settings</AlertTitle>
        <AlertDescription>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>• Campaign budget will be distributed across all ad sets</li>
            <li>• Define clear objectives for better performance</li>
            <li>• Enable CBO for automated budget optimization</li>
            <li>• Review Meta's advertising policies before proceeding</li>
          </ul>
        </AlertDescription>
      </Alert>

      <div className="grid gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Campaign Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-md"
            value={campaignSettings.name}
            onChange={e => setCampaignSettings({
              ...campaignSettings,
              name: e.target.value
            })}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Campaign Objective</label>
          <select 
            className="w-full px-3 py-2 border rounded-md"
            value={campaignSettings.objective}
            onChange={e => setCampaignSettings({
              ...campaignSettings,
              objective: e.target.value
            })}
          >
            <option value="CONVERSIONS">Conversions</option>
            <option value="AWARENESS">Brand Awareness</option>
            <option value="TRAFFIC">Traffic</option>
            <option value="ENGAGEMENT">Engagement</option>
            <option value="APP_INSTALLS">App Installs</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Budget Type</label>
          <div className="flex gap-4">
            <select
              className="flex-1 px-3 py-2 border rounded-md"
              value={campaignSettings.budgetType}
              onChange={e => setCampaignSettings({
                ...campaignSettings,
                budgetType: e.target.value
              })}
            >
              <option value="DAILY">Daily Budget</option>
              <option value="LIFETIME">Lifetime Budget</option>
            </select>
            <input
              type="number"
              placeholder="Amount"
              className="w-32 px-3 py-2 border rounded-md"
              value={campaignSettings.budgetAmount}
              onChange={e => setCampaignSettings({
                ...campaignSettings,
                budgetAmount: e.target.value
              })}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="cbo"
            checked={campaignSettings.cboEnabled}
            onChange={e => setCampaignSettings({
              ...campaignSettings,
              cboEnabled: e.target.checked
            })}
            className="rounded border-gray-300"
          />
          <label htmlFor="cbo" className="text-sm">
            Enable Campaign Budget Optimization (CBO)
          </label>
        </div>
      </div>
    </div>
  );
};
