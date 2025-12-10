import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, SafeAreaView, Text, View } from 'react-native';

import { NewsCard } from '@/components/NewsCard';
import { useBookmarks } from '@/hooks/useBookmarks';

export default function BookmarksScreen() {
  const router = useRouter();
  const { bookmarks, isBookmarked, toggle } = useBookmarks();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <FlatList
        contentContainerStyle={{ padding: 16, paddingBottom: 32, flexGrow: 1 }}
        data={bookmarks}
        keyExtractor={(item) => item.url}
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
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Ionicons name="bookmark-outline" size={32} color="#94a3b8" />
            <Text style={{ fontWeight: '700', fontSize: 16 }}>No bookmarks yet</Text>
            <Text style={{ color: '#6b7280', textAlign: 'center', paddingHorizontal: 24 }}>
              Save an article from the news tab to read it later, even offline.
            </Text>
            <Pressable
              style={{
                marginTop: 4,
                paddingHorizontal: 12,
                paddingVertical: 8,
                backgroundColor: '#0ea5e9',
                borderRadius: 8,
              }}
              onPress={() => router.push('/(tabs)/news')}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>Browse news</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}
