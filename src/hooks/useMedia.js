import { useEffect, useState } from 'react';

/** Subscribe to a CSS media query. */
export function useMedia(query, initial = false) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? initial : window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

/** True on large screens with a real pointer, where the scroll-driven hero runs. */
export const useDesktopMotion = () =>
  useMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
