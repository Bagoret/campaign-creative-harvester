import { useState } from "react";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { CampaignList } from "@/components/campaigns/CampaignList";
import { AdAccountSelector } from "@/components/accounts/AdAccountSelector";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Preview } from "@/components/preview/Preview";
import { StepIndicator } from "@/components/steps/StepIndicator";
import { AdConfigForm, AdConfig } from "@/components/forms/AdConfigForm";
import { LayoutGrid } from "lucide-react";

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
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white border-b border-black">
        <div className="max-w-[1200px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LayoutGrid className="w-5 h-5" />
              <h1 className="text-xl font-mono">Meta Ads Manager</h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 text-white hover:bg-white/10 rounded-md font-mono">
                Save Draft
              </button>
              <AdAccountSelector />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-4 py-8">
        {/* Step Progress */}
        <div className="mb-8">
          <StepIndicator currentStep={currentStep} steps={STEPS} />
        </div>

        {/* Content Area */}
        <div className="bg-[#FFF000] rounded-none border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          {currentStep === 0 && (
            <div>
              <h2 className="text-lg font-mono mb-4">Upload Images</h2>
              <ImageUploader onFilesSelected={setSelectedFiles} />
            </div>
          )}

          {currentStep === 1 && (
            <div>
              <h2 className="text-lg font-mono mb-4">Select Campaigns</h2>
              <CampaignList 
                onSelect={handleCampaignSelect} 
                selectedCampaigns={selectedCampaigns} 
              />
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-lg font-mono mb-4">Configure Ads</h2>
              <AdConfigForm 
                config={adConfig}
                onChange={setAdConfig}
              />
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2 className="text-lg font-mono mb-4">Review</h2>
              <Preview 
                files={selectedFiles} 
                campaignIds={selectedCampaigns}
              />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="font-mono border-2 border-black hover:bg-black hover:text-white disabled:opacity-50"
            >
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={isNextDisabled()}
              className="font-mono bg-black text-white hover:bg-black/80 disabled:opacity-50"
            >
              {currentStep === STEPS.length - 1 ? "Preview & Upload" : "Next"}
            </Button>
          </div>
        </div>
      </main>

      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl bg-white border-2 border-black rounded-none">
          <DialogHeader>
            <DialogTitle className="font-mono">Preview & Confirm</DialogTitle>
          </DialogHeader>
          <Preview files={selectedFiles} campaignIds={selectedCampaigns} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;