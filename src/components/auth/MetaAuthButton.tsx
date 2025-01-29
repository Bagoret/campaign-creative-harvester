import { Button } from "@/components/ui/button";
import { Facebook } from "lucide-react";
import { useMetaAuth } from "@/contexts/MetaAuthContext";
import { toast } from "@/components/ui/use-toast";

export const MetaAuthButton = () => {
  const { isAuthenticated, setAccessToken } = useMetaAuth();

  const handleAuth = async () => {
    try {
      // TODO: Implement Meta OAuth
      console.log("Authenticating with Meta...");
      const mockToken = "mock_token_" + Date.now();
      setAccessToken(mockToken);
      toast({
        title: "Successfully connected",
        description: "Your Meta account has been connected.",
      });
    } catch (error) {
      console.error("Auth error:", error);
      toast({
        title: "Authentication failed",
        description: "Could not connect to Meta. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    setAccessToken(null);
    toast({
      title: "Logged out",
      description: "You have been disconnected from Meta.",
    });
  };

  return (
    <Button
      onClick={isAuthenticated ? handleLogout : handleAuth}
      className={`${
        isAuthenticated ? "bg-red-500 hover:bg-red-600" : "bg-meta-blue hover:bg-meta-blue/90"
      } text-white flex items-center gap-2`}
    >
      <Facebook className="w-5 h-5" />
      {isAuthenticated ? "Disconnect Meta Account" : "Connect Meta Account"}
    </Button>
  );
};