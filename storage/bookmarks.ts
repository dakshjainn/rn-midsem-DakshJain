import AsyncStorage from '@react-native-async-storage/async-storage';

import { NewsArticle } from '@/types';

const BOOKMARKS_KEY = 'city-pulse-bookmarks';

export async function getBookmarks(): Promise<NewsArticle[]> {
  const raw = await AsyncStorage.getItem(BOOKMARKS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as NewsArticle[];
  } catch (error) {
    console.warn('Failed to parse bookmarks', error);
    return [];
  }
}

async function saveBookmarks(bookmarks: NewsArticle[]) {
  await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
}

export async function toggleBookmark(article: NewsArticle): Promise<NewsArticle[]> {
  const existing = await getBookmarks();
  const already = existing.find((item) => item.url === article.url);
  let updated: NewsArticle[];

  if (already) {
    updated = existing.filter((item) => item.url !== article.url);
  } else {
    updated = [article, ...existing];
  }

  await saveBookmarks(updated);
  return updated;
}

export async function removeBookmark(url: string): Promise<NewsArticle[]> {
  const existing = await getBookmarks();
  const updated = existing.filter((item) => item.url !== url);
  await saveBookmarks(updated);
  return updated;
}
