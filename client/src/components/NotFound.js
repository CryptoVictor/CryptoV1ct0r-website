import React from 'react';
import { FaArrowLeft } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from './Link';
import './showcase.css';

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <article className="post">
      <h1>{t.pageNotFound}</h1>
      <Link className="post-back" to="/"><FaArrowLeft size={12} /> {t.backHome}</Link>
    </article>
  );
};

export default NotFound;
