import React, { createContext, useContext, useState, useEffect } from 'react';
import translations from '../translations';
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

// Posts in the active language; a post without a translation falls back to English
export const usePosts = () => {
  const { language } = useLanguage();
  if (language !== 'pt') return posts;
  return posts.map(post => ({ ...post, ...postsPt[post.id] }));
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Check localStorage first, then browser language
    const saved = localStorage.getItem('language');
    if (saved === 'pt' || saved === 'en') {
      return saved;
    }
    return (navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en-US';
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};
