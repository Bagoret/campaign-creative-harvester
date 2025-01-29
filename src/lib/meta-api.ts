import { toast } from "@/components/ui/use-toast";

export interface MetaAdAccount {
  id: string;
  name: string;
}

export interface MetaCampaign {
  id: string;
  name: string;
  status: string;
}

export interface MetaAdSet {
  id: string;
  name: string;
  campaign_id: string;
  status: string;
}

export const fetchAdAccounts = async (accessToken: string): Promise<MetaAdAccount[]> => {
  // TODO: Implement Meta API call
  console.log("Fetching ad accounts with token:", accessToken);
  return [];
};

export const fetchCampaigns = async (adAccountId: string): Promise<MetaCampaign[]> => {
  // TODO: Implement Meta API call
  console.log("Fetching campaigns for account:", adAccountId);
  return [];
};

export const fetchAdSets = async (campaignId: string): Promise<MetaAdSet[]> => {
  // TODO: Implement Meta API call
  console.log("Fetching ad sets for campaign:", campaignId);
  return [];
};