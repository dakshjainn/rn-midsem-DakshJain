import { useEffect, useMemo, useState } from 'react';

import { NewsArticle } from '@/types';
import { getBookmarks, removeBookmark, toggleBookmark } from '@/storage/bookmarks';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const stored = await getBookmarks();
      setBookmarks(stored);
      setLoading(false);
    })();
  }, []);

  const isBookmarked = useMemo(
    () => (url: string) => bookmarks.some((item) => item.url === url),
    [bookmarks],
  );

  const toggle = async (article: NewsArticle) => {
    const updated = await toggleBookmark(article);
    setBookmarks(updated);
  };

  const remove = async (url: string) => {
    const updated = await removeBookmark(url);
    setBookmarks(updated);
  };

  return {
    bookmarks,
    loading,
    isBookmarked,
    toggle,
    remove,
  };
}
