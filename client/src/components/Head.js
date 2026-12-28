import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { headTags, pageOf } from '../seo';

// The build already wrote the tags of the first page; this one updates them on navigation
const Head = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pageOf(pathname);
    if (document.title === page.title && document.querySelector('[data-seo]')) {
      const canonical = document.querySelector('link[rel="canonical"]');
      if (!page.found || (canonical && canonical.href === page.url)) return;
    }
    document.head.querySelectorAll('[data-seo], title').forEach(tag => tag.remove());
    document.head.insertAdjacentHTML('beforeend', headTags(page));
  }, [pathname]);

  return null;
};

export default Head;
