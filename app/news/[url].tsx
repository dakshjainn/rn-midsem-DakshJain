import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useNavigation } from 'expo-router';
import { useCallback, useEffect, useMemo } from 'react';
import { ActivityIndicator, Pressable, SafeAreaView, Share, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function NewsWebViewScreen() {
  const params = useLocalSearchParams<{ url?: string; title?: string }>();
  const navigation = useNavigation();

  const articleUrl = useMemo(() => {
    if (!params.url) return '';
    const urlValue = Array.isArray(params.url) ? params.url[0] : params.url;
    try {
      return decodeURIComponent(urlValue);
    } catch {
      return urlValue;
    }
  }, [params.url]);

  const handleShare = useCallback(async () => {
    await Share.share({
      message: articleUrl,
      url: articleUrl,
      title: params.title as string | undefined,
    });
  }, [articleUrl, params.title]);

  useEffect(() => {
    navigation.setOptions({
      headerTitle: params.title ? String(params.title).slice(0, 32) : 'Article',
      headerRight: () => (
        <Pressable onPress={handleShare} hitSlop={12} style={{ paddingRight: 8 }}>
          <Ionicons name="share-outline" size={20} color="#0ea5e9" />
        </Pressable>
      ),
    });
  }, [handleShare, navigation, params.title]);

  if (!articleUrl) {
    return (
      <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <Text style={{ fontWeight: '700', fontSize: 16 }}>Missing article URL</Text>
        <Text style={{ color: '#6b7280', textAlign: 'center', marginTop: 8 }}>
          Go back and open the article again.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack.Screen options={{ headerBackTitle: 'Back' }} />
      <WebView
        source={{ uri: articleUrl }}
        startInLoadingState
        renderLoading={() => (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ActivityIndicator size="large" color="#0ea5e9" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
