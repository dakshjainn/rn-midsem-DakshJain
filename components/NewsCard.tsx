import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { NewsArticle } from '@/types';

type Props = {
  article: NewsArticle;
  onPress: () => void;
  onToggleBookmark: () => void;
  isBookmarked: boolean;
};

export function NewsCard({ article, onPress, onToggleBookmark, isBookmarked }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {article.image ? (
        <Image source={{ uri: article.image }} style={styles.image} contentFit="cover" />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Ionicons name="newspaper-outline" size={24} color="#6b7280" />
        </View>
      )}
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={2}>
            {article.title}
          </Text>
          <Pressable hitSlop={8} onPress={onToggleBookmark}>
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color={isBookmarked ? Colors.light.tint : '#6b7280'}
            />
          </Pressable>
        </View>
        {article.description ? (
          <Text style={styles.description} numberOfLines={3}>
            {article.description}
          </Text>
        ) : null}
        <View style={styles.footer}>
          {article.source ? <Text style={styles.source}>{article.source}</Text> : null}
          <Text style={styles.date}>{new Date(article.date).toLocaleString()}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  image: {
    height: 160,
    width: '100%',
  },
  placeholder: {
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
  },
  content: {
    padding: 12,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  description: {
    color: '#4b5563',
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  source: {
    color: '#2563eb',
    fontWeight: '600',
  },
  date: {
    color: '#6b7280',
    fontSize: 12,
  },
});
