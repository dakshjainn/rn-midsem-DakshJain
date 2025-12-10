import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { LEVEL_COLORS } from '@/constants/alerts';
import { Alert } from '@/types';

type Props = {
  alert: Alert;
};

const LEVEL_ICONS: Record<Alert['level'], keyof typeof Ionicons.glyphMap> = {
  info: 'information-circle-outline',
  warning: 'alert-circle-outline',
  critical: 'warning-outline',
};

export function AlertCard({ alert }: Props) {
  const color = LEVEL_COLORS[alert.level];

  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={styles.row}>
        <Ionicons name={LEVEL_ICONS[alert.level]} size={22} color={color} />
        <Text style={styles.title}>{alert.title}</Text>
      </View>
      <Text style={styles.description}>{alert.description}</Text>
      <View style={styles.row}>
        <View style={[styles.badge, { backgroundColor: `${color}22` }]}>
          <Text style={[styles.badgeText, { color }]}>{alert.level.toUpperCase()}</Text>
        </View>
        <Text style={styles.time}>{alert.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  description: {
    color: '#374151',
    lineHeight: 20,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  time: {
    color: '#6b7280',
    fontSize: 12,
  },
});
