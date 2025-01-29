import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface CampaignListProps {
  onSelect: (campaignId: string) => void;
  selectedCampaigns: string[];
}

export const CampaignList = ({ onSelect, selectedCampaigns }: CampaignListProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  // Placeholder campaigns (replace with actual data from Meta API)
  const campaigns = [
    { id: "1", name: "Summer Sale 2024", status: "Active" },
    { id: "2", name: "Spring Collection", status: "Active" },
    { id: "3", name: "Winter Clearance", status: "Paused" },
  ];

  const filteredCampaigns = campaigns.filter(campaign =>
    campaign.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Search campaigns..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="space-y-2">
        {filteredCampaigns.map((campaign) => (
          <div
            key={campaign.id}
            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedCampaigns.includes(campaign.id)
                ? "border-meta-blue bg-meta-blue/5"
                : "hover:border-meta-blue/50"
            }`}
            onClick={() => onSelect(campaign.id)}
          >
            <h3 className="font-medium">{campaign.name}</h3>
            <p className="text-sm text-gray-500">Status: {campaign.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};