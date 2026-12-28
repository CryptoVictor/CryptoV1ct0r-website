import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from './Link';
import { postPath } from '../routes';
import profile from './profile';
import NotFound from './NotFound';
import { FaArrowLeft, FaArrowRight } from './icons';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage, usePosts } from '../contexts/LanguageContext';
import AnimatedCanvas from './AnimatedCanvas';
import createArticleScene from './articleScene';
import GoogleAd from './GoogleAd';
import usePageColors from './usePageColors';
import { themeOf } from './postThemes';
import './showcase.css';

const WORDS_PER_MINUTE = 200;
const COLUMN = 760;

const Post = () => {
  const { slug } = useParams();
  const { t } = useLanguage();
  const { isDarkMode } = useDarkMode();
  const posts = usePosts();
  const progressRef = useRef(null);
  const index = posts.findIndex(item => item.slug === slug);
  const post = posts[index];
  const postId = post && post.id;
  const theme = themeOf(postId);
  const colors = theme[isDarkMode ? 'dark' : 'light'];
  const createScene = useMemo(() => createArticleScene(theme.scene, COLUMN), [theme]);
  usePageColors(colors);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    return () => window.scrollTo(0, 0);
  }, [postId]);

  // Thin bar under the menu with how much was read
  useEffect(() => {
    const update = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const read = Math.min(1, window.scrollY / Math.max(1, scrollHeight - clientHeight));
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${read})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [postId]);

  const newer = posts[index - 1];
  const older = index >= 0 ? posts[index + 1] : undefined;
  const minutes = post ? Math.max(1, Math.round(post.content.join(' ').split(/\s+/).length / WORDS_PER_MINUTE)) : 0;

  if (!post) return <NotFound />;

  return (
    <>
      <AnimatedCanvas createScene={createScene} theme={colors} />
      <article className="post" key={postId}>
        <div className="post-progress"><i ref={progressRef} /></div>
        <Link className="post-back" to="/blog"><FaArrowLeft size={12} /> {t.allPosts}</Link>
        <header>
          <h1>{post.title}</h1>
          <p className="post-subtitle">{post.subtitle}</p>
          <p className="post-meta"><Link to="/about" rel="author">{profile.name}</Link> • <time dateTime={post.date.split('/').reverse().join('-')}>{post.date}</time> • {minutes} {t.minRead}</p>
        </header>
        <img className="post-cover" src={post.image} alt={post.title} />
        <div className="post-body">
          {post.content.map((paragraph, i) => (
            <p key={i} className={paragraph.startsWith('•') ? 'post-bullet' : undefined}>{paragraph}</p>
          ))}
        </div>
        <GoogleAd />
        <nav className="post-nav" aria-label={t.blog}>
          {newer && <Link to={postPath(newer)}><small><FaArrowLeft size={11} /> {t.newerPost}</small>{newer.title}</Link>}
          {older && <Link className="older" to={postPath(older)}><small>{t.olderPost} <FaArrowRight size={11} /></small>{older.title}</Link>}
        </nav>
      </article>
    </>
  );
};

export default Post;
