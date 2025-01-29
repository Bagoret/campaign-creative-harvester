import { ImageUploader } from "@/components/upload/ImageUploader";
import { CampaignList } from "@/components/campaigns/CampaignList";
import { AdAccountSelector } from "@/components/accounts/AdAccountSelector";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { Preview } from "@/components/preview/Preview";

const Index = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedCampaigns, setSelectedCampaigns] = useState<string[]>([]);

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

  const handlePreview = () => {
    setShowPreview(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-meta-blue">Meta Ads Manager</h1>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="space-y-8">
          <AdAccountSelector />
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Campaigns</h2>
                <CampaignList onSelect={handleCampaignSelect} selectedCampaigns={selectedCampaigns} />
              </div>
            </div>

            <div className="md:col-span-8 lg:col-span-9">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Upload Images</h2>
                  <Button 
                    onClick={handlePreview}
                    disabled={selectedFiles.length === 0 || selectedCampaigns.length === 0}
                  >
                    Preview & Upload
                  </Button>
                </div>
                <ImageUploader onFilesSelected={handleFilesSelected} />
              </div>
            </div>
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