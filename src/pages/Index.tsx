import { MetaAuthButton } from "@/components/auth/MetaAuthButton";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { CampaignList } from "@/components/campaigns/CampaignList";
import { AdAccountSelector } from "@/components/accounts/AdAccountSelector";
import { useMetaAuth } from "@/contexts/MetaAuthContext";

const Index = () => {
  const { isAuthenticated } = useMetaAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-meta-blue">Meta Ads Manager</h1>
            <MetaAuthButton />
          </div>
        </div>
      </header>

      <main className="container py-8">
        {isAuthenticated ? (
          <div className="space-y-8">
            <AdAccountSelector />
            <div className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-4 lg:col-span-3">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h2 className="text-lg font-semibold mb-4">Campaigns</h2>
                  <CampaignList />
                </div>
              </div>

              <div className="md:col-span-8 lg:col-span-9">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h2 className="text-lg font-semibold mb-4">Upload Images</h2>
                  <ImageUploader />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold mb-4">Connect your Meta Account to get started</h2>
            <p className="text-gray-600 mb-8">
              You'll need to connect your Meta account to access your campaigns and upload images.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;