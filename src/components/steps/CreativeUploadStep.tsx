
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { AdConfigForm, AdConfig } from "@/components/forms/AdConfigForm";

interface CreativeUploadStepProps {
  onFilesSelected: (files: File[]) => void;
  adConfig: AdConfig;
  onAdConfigChange: (config: AdConfig) => void;
}

export const CreativeUploadStep = ({ 
  onFilesSelected, 
  adConfig, 
  onAdConfigChange 
}: CreativeUploadStepProps) => {
  return (
    <div className="space-y-6">
      <Alert className="bg-[#FFE300] border-l-4 border-[#E6CD00]">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Creative Best Practices</AlertTitle>
        <AlertDescription>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>• Use high-quality images (1200x628px recommended)</li>
            <li>• Keep text under 20% of the image area</li>
            <li>• Write clear, compelling headlines</li>
            <li>• Test different CTAs for better performance</li>
          </ul>
        </AlertDescription>
      </Alert>

      <div>
        <h2 className="text-lg font-mono mb-4">Upload Images</h2>
        <ImageUploader onFilesSelected={onFilesSelected} />
      </div>
      <div className="space-y-4">
        <AdConfigForm 
          config={adConfig}
          onChange={onAdConfigChange}
        />
      </div>
    </div>
  );
};
