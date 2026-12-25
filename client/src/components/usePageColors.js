import { useEffect } from 'react';

// Recolors the whole site, header and footer included, and restores it on the way out
const usePageColors = ({ bg, text, muted, accent }) => {
  useEffect(() => {
    const { style } = document.documentElement;
    const colors = {
      '--bg-primary': bg,
      '--bg-secondary': `${accent}33`,
      '--text-primary': text,
      '--text-secondary': muted,
      '--accent-primary': accent,
      '--border-color': `${accent}55`
    };
    Object.keys(colors).forEach(name => style.setProperty(name, colors[name]));
    return () => Object.keys(colors).forEach(name => style.removeProperty(name));
  }, [bg, text, muted, accent]);
};

export default usePageColors;
