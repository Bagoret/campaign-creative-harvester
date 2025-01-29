import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export const CampaignList = () => {
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Search campaigns..."
          className="pl-10"
        />
      </div>
      
      <div className="space-y-2">
        {/* Placeholder campaigns */}
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-4 border rounded-lg hover:border-meta-blue/50 cursor-pointer transition-colors"
          >
            <h3 className="font-medium">Campaign {i}</h3>
            <p className="text-sm text-gray-500">Status: Active</p>
          </div>
        ))}
      </div>
    </div>
  );
};