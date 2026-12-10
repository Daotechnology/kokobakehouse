import { useEffect } from 'react';

// #menu doesn't exist until React renders, so the browser can't jump to it on load.
export function useScrollToHashOnLoad() {
  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    if (targetId) document.getElementById(targetId)?.scrollIntoView();
  }, []);
}
