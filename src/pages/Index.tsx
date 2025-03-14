
import { useState } from "react";
import { AdConfigForm, type AdConfig } from "@/components/forms/AdConfigForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Preview } from "@/components/preview/Preview";
import { 
  LayoutGrid,
  BarChart4,
  Target,
  ImageIcon,
  Settings,
} from "lucide-react";
import { StepProgress, type Step } from "@/components/steps/StepProgress";
import { CampaignSetupStep } from "@/components/steps/CampaignSetupStep";
import { AdSetConfigStep } from "@/components/steps/AdSetConfigStep";
import { CreativeUploadStep } from "@/components/steps/CreativeUploadStep";
import { ReviewStep } from "@/components/steps/ReviewStep";
import { AdAccountSelector } from "@/components/accounts/AdAccountSelector";

const STEPS: Step[] = [
  { id: 'campaign', title: 'Campaign Setup', icon: BarChart4, description: "Set up your campaign" },
  { id: 'adset', title: 'Ad Set Configuration', icon: Target, description: "Configure your ad set" },
  { id: 'creative', title: 'Creative Upload', icon: ImageIcon, description: "Upload your creatives" },
  { id: 'review', title: 'Review & Submit', icon: Settings, description: "Review and publish" }
];

const Index = () => {
  const [currentStep, setCurrentStep] = useState('campaign');
  const [showPreview, setShowPreview] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedCampaigns, setSelectedCampaigns] = useState<string[]>([]);
  
  const [campaignSettings, setCampaignSettings] = useState({
    name: '',
    objective: 'CONVERSIONS',
    budgetType: 'DAILY',
    budgetAmount: '',
    cboEnabled: false
  });

  const [adSetSettings, setAdSetSettings] = useState({
    name: '',
    targeting: {
      age_min: 18,
      age_max: 65,
      gender: 'ALL',
      locations: [],
      interests: []
    },
    placement: 'AUTOMATIC',
    optimization: 'CONVERSIONS',
    startDate: '',
    endDate: ''
  });

  const [adConfig, setAdConfig] = useState<AdConfig>({
    headline: "",
    primaryText: "",
    description: "",
    callToAction: "SHOP_NOW",
    destinationUrl: "",
  });

  const handleCampaignSelect = (campaignId: string) => {
    setSelectedCampaigns(prev => 
      prev.includes(campaignId) 
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    );
  };

  const handleNext = () => {
    const currentIndex = STEPS.findIndex(step => step.id === currentStep);
    if (currentIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentIndex + 1].id);
    } else {
      setShowPreview(true);
    }
  };

  const handleBack = () => {
    const currentIndex = STEPS.findIndex(step => step.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(STEPS[currentIndex - 1].id);
    }
  };

  const isNextDisabled = () => {
    switch (currentStep) {
      case 'campaign':
        return !campaignSettings.name || !campaignSettings.budgetAmount;
      case 'adset':
        return !adSetSettings.name;
      case 'creative':
        return selectedFiles.length === 0;
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'campaign':
        return (
          <CampaignSetupStep 
            campaignSettings={campaignSettings}
            setCampaignSettings={setCampaignSettings}
          />
        );

      case 'adset':
        return (
          <AdSetConfigStep 
            onSelect={handleCampaignSelect}
            selectedCampaigns={selectedCampaigns}
          />
        );

      case 'creative':
        return (
          <CreativeUploadStep
            onFilesSelected={setSelectedFiles}
            adConfig={adConfig}
            onAdConfigChange={setAdConfig}
          />
        );

      case 'review':
        return (
          <ReviewStep
            campaignSettings={campaignSettings}
            files={selectedFiles}
            campaignIds={selectedCampaigns}
          />
        );

      default:
        return null;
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
        <StepProgress steps={STEPS} currentStep={currentStep} />

        {/* Content Area */}
        <div className="bg-[#FFF000] rounded-none border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          {renderStepContent()}
          
          {/* Navigation Buttons */}
          <div className="mt-8 flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === STEPS[0].id}
              className="font-mono border-2 border-black hover:bg-black hover:text-white disabled:opacity-50"
            >
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={isNextDisabled()}
              className="font-mono bg-black text-white hover:bg-black/80 disabled:opacity-50"
            >
              {currentStep === STEPS[STEPS.length - 1].id ? "Preview & Upload" : "Next"}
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
