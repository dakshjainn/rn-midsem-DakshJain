import axios from 'axios';
import Constants from 'expo-constants';

import { NewsArticle } from '@/types';

const API_URL = 'https://newsapi.org/v2/everything';

const apiKey =
  process.env.EXPO_PUBLIC_NEWS_API_KEY ||
  (Constants.expoConfig?.extra as Record<string, string> | undefined)?.newsApiKey;

const client = axios.create({
  baseURL: API_URL,
  timeout: 8000,
});

type NewsApiArticle = {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source?: { name?: string };
};

type NewsApiResponse = {
  articles: NewsApiArticle[];
};

export async function fetchNewsByCity(city: string): Promise<NewsArticle[]> {
  if (!apiKey) {
    throw new Error('Add EXPO_PUBLIC_NEWS_API_KEY to fetch news.');
  }

  const { data } = await client.get<NewsApiResponse>('', {
    params: {
      q: city,
      language: 'en',
      sortBy: 'publishedAt',
      pageSize: 30,
      apiKey,
    },
  });

  return data.articles.map((article) => ({
    title: article.title,
    description: article.description ?? '',
    url: article.url,
    image: article.urlToImage,
    date: article.publishedAt,
    source: article.source?.name,
  }));
}
