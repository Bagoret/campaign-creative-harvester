import { Button } from "@/components/ui/button";
import { Facebook } from "lucide-react";

export const MetaAuthButton = () => {
  const handleAuth = () => {
    // TODO: Implement Meta OAuth
    console.log("Authenticating with Meta...");
  };

  return (
    <Button
      onClick={handleAuth}
      className="bg-meta-blue hover:bg-meta-blue/90 text-white flex items-center gap-2"
    >
      <Facebook className="w-5 h-5" />
      Connect Meta Account
    </Button>
  );
};