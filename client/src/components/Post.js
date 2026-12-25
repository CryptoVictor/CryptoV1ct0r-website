import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage, usePosts } from '../contexts/LanguageContext';
import AnimatedCanvas from './AnimatedCanvas';
import GoogleAd from './GoogleAd';
import usePageColors from './usePageColors';
import { themeOf } from './postThemes';
import './showcase.css';

const WORDS_PER_MINUTE = 200;
const COLUMN = 760;

// The scene of the post, almost gone behind the reading column
const createPostScene = scene => () => {
  let width = 0;
  let height = 0;
  const draw = (ctx, t, dt, colors) => {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    scene(ctx, width, height, t, colors, 0.8);
    ctx.restore();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = 1;
    const margin = (width - COLUMN) / 2;
    if (margin > 60) {
      const fade = ctx.createLinearGradient(margin - 60, 0, width - margin + 60, 0);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(0.1, 'rgba(0,0,0,0.88)');
      fade.addColorStop(0.9, 'rgba(0,0,0,0.88)');
      fade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fade;
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.85)';
    }
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';
  };
  return { resize: (w, h) => { width = w; height = h; }, draw };
};

const Post = () => {
  const { postId } = useParams();
  const { t } = useLanguage();
  const { isDarkMode } = useDarkMode();
  const posts = usePosts();
  const progressRef = useRef(null);
  const index = posts.findIndex(({ id }) => id === postId);
  const post = posts[index];
  const theme = themeOf(postId);
  const colors = theme[isDarkMode ? 'dark' : 'light'];
  const createScene = useMemo(() => createPostScene(theme.scene), [theme]);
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

  return (
    <>
      <AnimatedCanvas createScene={createScene} theme={colors} />
      {post ? (
        <article className="post" key={postId}>
          <div className="post-progress"><i ref={progressRef} /></div>
          <Link className="post-back" to="/blog"><FaArrowLeft size={12} /> {t.allPosts}</Link>
          <header>
            <h1>{post.title}</h1>
            <p className="post-subtitle">{post.subtitle}</p>
            <p className="post-meta">{post.author} • {post.date} • {minutes} {t.minRead}</p>
          </header>
          <img className="post-cover" src={post.image} alt="" />
          <div className="post-body">
            {post.content.map((paragraph, i) => (
              <p key={i} className={paragraph.startsWith('•') ? 'post-bullet' : undefined}>{paragraph}</p>
            ))}
          </div>
          <GoogleAd />
          <nav className="post-nav" aria-label={t.blog}>
            {newer && <Link to={`/${newer.id}`}><small><FaArrowLeft size={11} /> {t.newerPost}</small>{newer.title}</Link>}
            {older && <Link className="older" to={`/${older.id}`}><small>{t.olderPost} <FaArrowRight size={11} /></small>{older.title}</Link>}
          </nav>
        </article>
      ) : (
        <article className="post"><h1>{t.postNotFound}</h1><Link className="post-back" to="/blog"><FaArrowLeft size={12} /> {t.allPosts}</Link></article>
      )}
    </>
  );
};

export default Post;
