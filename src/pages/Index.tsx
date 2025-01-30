import { useState, useCallback, useEffect } from "react";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { CampaignList } from "@/components/campaigns/CampaignList";
import { AdAccountSelector } from "@/components/accounts/AdAccountSelector";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Preview } from "@/components/preview/Preview";
import { AdConfigForm, type AdConfig } from "@/components/forms/AdConfigForm";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { 
  Upload, 
  ImageIcon,
  Settings,
  LayoutGrid,
  Target,
  BarChart4,
  AlertCircle
} from "lucide-react";

const STEPS = [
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
  const [dragActive, setDragActive] = useState(false);
  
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
                  onChange={e => setCampaignSettings(prev => ({
                    ...prev,
                    name: e.target.value
                  }))}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Campaign Objective</label>
                <select 
                  className="w-full px-3 py-2 border rounded-md"
                  value={campaignSettings.objective}
                  onChange={e => setCampaignSettings(prev => ({
                    ...prev,
                    objective: e.target.value
                  }))}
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
                    onChange={e => setCampaignSettings(prev => ({
                      ...prev,
                      budgetType: e.target.value
                    }))}
                  >
                    <option value="DAILY">Daily Budget</option>
                    <option value="LIFETIME">Lifetime Budget</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Amount"
                    className="w-32 px-3 py-2 border rounded-md"
                    value={campaignSettings.budgetAmount}
                    onChange={e => setCampaignSettings(prev => ({
                      ...prev,
                      budgetAmount: e.target.value
                    }))}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="cbo"
                  checked={campaignSettings.cboEnabled}
                  onChange={e => setCampaignSettings(prev => ({
                    ...prev,
                    cboEnabled: e.target.checked
                  }))}
                  className="rounded border-gray-300"
                />
                <label htmlFor="cbo" className="text-sm">
                  Enable Campaign Budget Optimization (CBO)
                </label>
              </div>
            </div>
          </div>
        );

      case 'adset':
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
                onSelect={handleCampaignSelect} 
                selectedCampaigns={selectedCampaigns} 
              />
            </div>
          </div>
        );

      case 'creative':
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
              <ImageUploader onFilesSelected={setSelectedFiles} />
            </div>
            <div className="space-y-4">
              <AdConfigForm 
                config={adConfig}
                onChange={setAdConfig}
              />
            </div>
          </div>
        );

      case 'review':
        return (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-3">Campaign Details</h3>
              <div className="grid gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span>{campaignSettings.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Objective:</span>
                  <span>{campaignSettings.objective}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget:</span>
                  <span>{campaignSettings.budgetType} - ${campaignSettings.budgetAmount}</span>
                </div>
              </div>
            </div>
            <Preview 
              files={selectedFiles} 
              campaignIds={selectedCampaigns}
            />
          </div>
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
        <div className="mb-8">
          <div className="flex justify-between">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div 
                  className={`flex flex-col items-center ${
                    currentStep === step.id ? 'text-black' : 'text-gray-400'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center
                    ${currentStep === step.id ? 'bg-[#FFF000]' : 'bg-gray-100'}`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm mt-2 font-mono">{step.title}</span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className="w-full h-px bg-gray-200 mx-4 mt-5" />
                )}
              </div>
            ))}
          </div>
        </div>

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
