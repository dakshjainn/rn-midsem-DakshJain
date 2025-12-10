import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, SafeAreaView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { NewsCard } from '@/components/NewsCard';
import { useCity } from '@/context/CityContext';
import { useBookmarks } from '@/hooks/useBookmarks';
import { fetchNewsByCity } from '@/services/newsApi';
import { NewsArticle } from '@/types';

export default function NewsFeedScreen() {
  const router = useRouter();
  const { city } = useCity();
  const { isBookmarked, toggle } = useBookmarks();

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadNews = async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    setError(null);
    try {
      const data = await fetchNewsByCity(city);
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load news');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city]);

  const onRefresh = () => {
    setRefreshing(true);
    loadNews(true);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
      <FlatList
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        data={articles}
        keyExtractor={(item) => item.url}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListHeaderComponent={
          <View style={{ marginBottom: 8 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>
              City: {city}
            </Text>
            <Text style={{ color: '#6b7280', marginTop: 4 }}>
              Pull to refresh for the latest updates.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            onPress={() =>
              router.push({
                pathname: '/news/[url]',
                params: { url: encodeURIComponent(item.url), title: item.title },
              })
            }
            onToggleBookmark={() => toggle(item)}
            isBookmarked={isBookmarked(item.url)}
          />
        )}
        ListEmptyComponent={
          <View style={{ paddingTop: 80, alignItems: 'center', gap: 8 }}>
            {loading ? (
              <ActivityIndicator size="large" color="#0ea5e9" />
            ) : (
              <>
                <Text style={{ fontWeight: '700', fontSize: 16 }}>No articles yet</Text>
                <Text style={{ color: '#6b7280', textAlign: 'center' }}>
                  {error
                    ? error
                    : 'Try pulling to refresh or selecting a different city from the home screen.'}
                </Text>
              </>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}
