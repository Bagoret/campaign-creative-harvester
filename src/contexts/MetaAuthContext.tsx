import { createContext, useContext, useState, ReactNode } from "react";

interface MetaAuthContextType {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  isAuthenticated: boolean;
}

const MetaAuthContext = createContext<MetaAuthContextType | undefined>(undefined);

export function MetaAuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(null);

  return (
    <MetaAuthContext.Provider
      value={{
        accessToken,
        setAccessToken,
        isAuthenticated: !!accessToken,
      }}
    >
      {children}
    </MetaAuthContext.Provider>
  );
}

export function useMetaAuth() {
  const context = useContext(MetaAuthContext);
  if (context === undefined) {
    throw new Error("useMetaAuth must be used within a MetaAuthProvider");
  }
  return context;
}