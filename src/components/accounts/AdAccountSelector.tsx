import { useQuery } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fetchAdAccounts } from "@/lib/meta-api";
import { useMetaAuth } from "@/contexts/MetaAuthContext";

export const AdAccountSelector = () => {
  const { accessToken } = useMetaAuth();

  const { data: adAccounts, isLoading } = useQuery({
    queryKey: ["adAccounts", accessToken],
    queryFn: () => fetchAdAccounts(accessToken!),
    enabled: !!accessToken,
  });

  if (!accessToken) return null;

  return (
    <div className="w-full max-w-xs">
      <Select disabled={isLoading}>
        <SelectTrigger>
          <SelectValue placeholder="Select Ad Account" />
        </SelectTrigger>
        <SelectContent>
          {adAccounts?.map((account) => (
            <SelectItem key={account.id} value={account.id}>
              {account.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};