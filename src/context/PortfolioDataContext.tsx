"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CMSDatabase } from "@/types/cms";
import { INITIAL_CMS_DATA } from "@/lib/db/initialData";

interface PortfolioDataContextType {
  data: CMSDatabase;
  loading: boolean;
  refreshData: () => Promise<void>;
}

const PortfolioDataContext = createContext<PortfolioDataContextType>({
  data: INITIAL_CMS_DATA,
  loading: false,
  refreshData: async () => {},
});

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<CMSDatabase>(INITIAL_CMS_DATA);
  const [loading, setLoading] = useState(false);

  const refreshData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/content", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setData((prev) => ({
          ...prev,
          ...json,
          profile: { ...prev.profile, ...(json.profile || {}) },
          hero: { ...prev.hero, ...(json.hero || {}) },
          about: { ...prev.about, ...(json.about || {}) },
          seo: { ...prev.seo, ...(json.seo || {}) },
        }));
      }
    } catch (err) {
      console.warn("Could not load dynamic CMS content, using cached data.", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <PortfolioDataContext.Provider value={{ data, loading, refreshData }}>
      {children}
    </PortfolioDataContext.Provider>
  );
};

export const usePortfolioData = () => useContext(PortfolioDataContext);
