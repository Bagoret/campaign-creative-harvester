
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export interface AdConfig {
  headline: string;
  primaryText: string;
  description?: string;
  callToAction: string;
  destinationUrl: string;
}

interface AdConfigFormProps {
  onChange: (config: AdConfig) => void;
  config: AdConfig;
}

const CTA_OPTIONS = [
  "SHOP_NOW",
  "LEARN_MORE",
  "SIGN_UP",
  "BOOK_NOW",
  "GET_OFFER",
] as const;

export const AdConfigForm = ({ onChange, config }: AdConfigFormProps) => {
  const handleChange = (field: keyof AdConfig, value: string) => {
    onChange({ ...config, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium">Headline</label>
        <Input
          value={config.headline}
          onChange={(e) => handleChange("headline", e.target.value)}
          placeholder="Enter your headline"
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Primary Text</label>
        <Textarea
          value={config.primaryText}
          onChange={(e) => handleChange("primaryText", e.target.value)}
          placeholder="Enter your primary text"
          className="mt-1 min-h-[80px]"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Description (Optional)</label>
        <Input
          value={config.description || ""}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Enter a description"
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Call to Action</label>
        <Select
          value={config.callToAction}
          onValueChange={(value) => handleChange("callToAction", value)}
        >
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select a CTA" />
          </SelectTrigger>
          <SelectContent>
            {CTA_OPTIONS.map((cta) => (
              <SelectItem key={cta} value={cta}>
                {cta.replace(/_/g, " ")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm font-medium">Destination URL</label>
        <Input
          value={config.destinationUrl}
          onChange={(e) => handleChange("destinationUrl", e.target.value)}
          placeholder="Enter destination URL"
          className="mt-1"
          type="url"
        />
      </div>
    </div>
  );
};
