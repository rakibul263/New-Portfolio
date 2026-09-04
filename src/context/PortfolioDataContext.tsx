"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { CMSDatabase, BlogPostItem, ProjectItem } from "@/types/cms";
import { INITIAL_CMS_DATA } from "@/lib/db/initialData";

const CACHE_KEY = "portfolio_cms_cache_v1";

interface PortfolioDataContextType {
  data: CMSDatabase;
  loading: boolean;
  isInitialized: boolean;
  refreshData: () => Promise<void>;
  injectBlog: (blog: BlogPostItem) => void;
  injectProject: (project: ProjectItem) => void;
}

const PortfolioDataContext = createContext<PortfolioDataContextType>({
  data: INITIAL_CMS_DATA,
  loading: true,
  isInitialized: false,
  refreshData: async () => {},
  injectBlog: () => {},
  injectProject: () => {},
});

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<CMSDatabase>(INITIAL_CMS_DATA);
  const [loading, setLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  // In-memory / storage sync
  const injectBlog = useCallback((newBlog: BlogPostItem) => {
    setData((prev) => {
      const existingIdx = (prev.blogs || []).findIndex(
        (b) => b.id === newBlog.id || (b.slug && b.slug === newBlog.slug)
      );
      let updatedBlogs: BlogPostItem[];
      if (existingIdx >= 0) {
        updatedBlogs = [...prev.blogs];
        updatedBlogs[existingIdx] = newBlog;
      } else {
        updatedBlogs = [newBlog, ...(prev.blogs || [])];
      }
      const updated = { ...prev, blogs: updatedBlogs };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore quota error
      }
      return updated;
    });
  }, []);

  const injectProject = useCallback((newProject: ProjectItem) => {
    setData((prev) => {
      const existingIdx = (prev.projects || []).findIndex(
        (p) => p.id === newProject.id || (p.slug && p.slug === newProject.slug)
      );
      let updatedProjects: ProjectItem[];
      if (existingIdx >= 0) {
        updatedProjects = [...prev.projects];
        updatedProjects[existingIdx] = newProject;
      } else {
        updatedProjects = [newProject, ...(prev.projects || [])];
      }
      const updated = { ...prev, projects: updatedProjects };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore quota error
      }
      return updated;
    });
  }, []);

  const refreshData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/content", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setData((prev) => {
          const merged: CMSDatabase = {
            ...prev,
            ...json,
            profile: { ...prev.profile, ...(json.profile || {}) },
            hero: { ...prev.hero, ...(json.hero || {}) },
            about: { ...prev.about, ...(json.about || {}) },
            seo: { ...prev.seo, ...(json.seo || {}) },
          };
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(merged));
          } catch {
            // Storage quota warning ignored
          }
          return merged;
        });
      }
    } catch (err) {
      console.warn("Could not load dynamic CMS content, using cached data.", err);
    } finally {
      setLoading(false);
      setIsInitialized(true);
    }
  };

  useEffect(() => {
    // Attempt instant hydration from local cache
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === "object") {
          setData((prev) => ({
            ...prev,
            ...parsed,
            profile: { ...prev.profile, ...(parsed.profile || {}) },
            hero: { ...prev.hero, ...(parsed.hero || {}) },
            about: { ...prev.about, ...(parsed.about || {}) },
            seo: { ...prev.seo, ...(parsed.seo || {}) },
          }));
          setIsInitialized(true);
        }
      }
    } catch (err) {
      console.warn("Error reading CMS cache from localStorage:", err);
    }

    refreshData();
  }, []);

  return (
    <PortfolioDataContext.Provider
      value={{
        data,
        loading,
        isInitialized,
        refreshData,
        injectBlog,
        injectProject,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};

export const usePortfolioData = () => useContext(PortfolioDataContext);
