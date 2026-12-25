import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { useLanguage, usePosts } from '../contexts/LanguageContext';
import Showcase from './Showcase';
import { themeOf } from './postThemes';
import postsData from './postsData';

const scenes = Object.fromEntries(postsData.map(({ id }) => [id, themeOf(id).scene]));

const Blog = () => {
  const { language, t } = useLanguage();
  const posts = usePosts();
  const items = useMemo(() => posts.map(post => ({ ...post, ...themeOf(post.id) })), [language]);

  return (
    <Showcase
      items={items}
      scenes={scenes}
      label={t.blog}
      renderVisual={post => (
        <Link to={`/${post.id}`} className="showcase-visual home-cover">
          <img src={post.image} alt={post.title} />
        </Link>
      )}
      renderText={post => (
        <>
          <p className="showcase-meta">{post.date}</p>
          <h2 className="paper-title blog-title">{post.title}</h2>
          <p>{post.subtitle}</p>
          <p className="home-actions">
            <Link className="paper-button" to={`/${post.id}`}>{t.readPost} <FaArrowRight size={12} /></Link>
          </p>
        </>
      )}
    />
  );
};

export default Blog;
