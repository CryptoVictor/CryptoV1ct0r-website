import React, { createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import translations from '../translations';
import { languageOf } from '../routes';
import posts from '../components/postsData';
import postsPt from '../components/postsDataPt';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const postsIn = language => {
  if (language !== 'pt') return posts;
  return posts.map(post => ({ ...post, ...postsPt[post.id] }));
};

// Posts in the active language; a post without a translation falls back to English
export const usePosts = () => postsIn(useLanguage().language);

// The address decides the language, so each language can be indexed and shared
export const LanguageProvider = ({ children }) => {
  const language = languageOf(useLocation().pathname);

  // index.html reads this to send people who come back to the home page to their language
  useEffect(() => {
    try { localStorage.setItem('language', language); } catch (e) { /* storage blocked */ }
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};
