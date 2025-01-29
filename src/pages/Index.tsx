import { useState } from "react";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { CampaignList } from "@/components/campaigns/CampaignList";
import { AdAccountSelector } from "@/components/accounts/AdAccountSelector";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Preview } from "@/components/preview/Preview";
import { StepIndicator } from "@/components/steps/StepIndicator";
import { AdConfigForm, AdConfig } from "@/components/forms/AdConfigForm";

const STEPS = [
  { title: "Upload", description: "Upload your images" },
  { title: "Select", description: "Choose campaigns" },
  { title: "Configure", description: "Set up your ads" },
  { title: "Review", description: "Preview and confirm" },
];

const Index = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedCampaigns, setSelectedCampaigns] = useState<string[]>([]);
  const [adConfig, setAdConfig] = useState<AdConfig>({
    headline: "",
    primaryText: "",
    description: "",
    callToAction: "SHOP_NOW",
    destinationUrl: "",
  });

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files);
  };

  const handleCampaignSelect = (campaignId: string) => {
    setSelectedCampaigns(prev => 
      prev.includes(campaignId) 
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    );
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowPreview(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const isNextDisabled = () => {
    switch (currentStep) {
      case 0:
        return selectedFiles.length === 0;
      case 1:
        return selectedCampaigns.length === 0;
      case 2:
        return !adConfig.headline || !adConfig.primaryText || !adConfig.destinationUrl;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-meta-blue">Meta Ads Manager</h1>
            <AdAccountSelector />
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="mb-8">
          <StepIndicator currentStep={currentStep} steps={STEPS} />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          {currentStep === 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Upload Images</h2>
              <ImageUploader onFilesSelected={handleFilesSelected} />
            </div>
          )}

          {currentStep === 1 && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Select Campaigns</h2>
              <CampaignList 
                onSelect={handleCampaignSelect} 
                selectedCampaigns={selectedCampaigns} 
              />
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Configure Ads</h2>
              <AdConfigForm 
                config={adConfig}
                onChange={setAdConfig}
              />
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Review</h2>
              <Preview 
                files={selectedFiles} 
                campaignIds={selectedCampaigns}
              />
            </div>
          )}

          <div className="mt-6 flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={isNextDisabled()}
            >
              {currentStep === STEPS.length - 1 ? "Preview & Upload" : "Next"}
            </Button>
          </div>
        </div>
      </main>

      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Preview & Confirm</DialogTitle>
          </DialogHeader>
          <Preview files={selectedFiles} campaignIds={selectedCampaigns} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;