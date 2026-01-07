import { useState, useEffect, useCallback } from 'react';
import { Tab } from '../types';
import { getTabFromUrl, updateUrlWithTab } from '../utils/urlUtils';

/**
 * hook for optimization URL
 */
export function useTabNavigation() {
  // initialize URL
  const [activeTab, setActiveTab] = useState<Tab>(() => getTabFromUrl());

  // Update URL when change tab
  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab);
    updateUrlWithTab(tab);
  }, []);

  // listen URL
  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getTabFromUrl());
    };

    window.addEventListener('popstate', handlePopState);
    
    // Cleanup
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  return {
    activeTab,
    setActiveTab: handleTabChange,
  };
}