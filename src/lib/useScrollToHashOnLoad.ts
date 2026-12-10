import { useEffect } from 'react';

// The browser looks for #menu before React has rendered it, so links like /#menu land at the top.
export function useScrollToHashOnLoad() {
  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    if (targetId) document.getElementById(targetId)?.scrollIntoView();
  }, []);
}
