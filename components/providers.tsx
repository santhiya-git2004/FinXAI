"use client";

import { createContext, useContext, useMemo } from "react";
import { createSupabaseBrowserClient } from "@/services/supabase";

type AppContextValue = {
  supabaseConfigured: boolean;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const value = useMemo(
    () => ({
      supabaseConfigured: Boolean(createSupabaseBrowserClient()),
    }),
    [],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppProviders");
  }

  return context;
}
