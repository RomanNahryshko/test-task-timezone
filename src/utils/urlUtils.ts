import { Tab } from '../types';


export function getTabFromUrl(): Tab {
  const searchParams = new URLSearchParams(window.location.search);
  const tabParam = searchParams.get('tab');
  
  if (tabParam === 'planner') {
    return Tab.Planner;
  } else if (tabParam === 'converter') {
    return Tab.Converter;
  }
  
  const hash = window.location.hash.substring(1);
  if (hash === 'planner') {
    return Tab.Planner;
  } else if (hash === 'converter') {
    return Tab.Converter;
  }
  
  return Tab.Converter;
}


export function updateUrlWithTab(tab: Tab): void {
  const tabName = tab === Tab.Converter ? 'converter' : 'planner';
  
  const url = new URL(window.location.href);
  url.searchParams.set('tab', tabName);
  
  window.history.pushState({}, '', url.toString());
}