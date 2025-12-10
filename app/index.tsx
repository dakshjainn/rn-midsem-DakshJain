import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CITY_OPTIONS } from '@/constants/cities';
import { useCity } from '@/context/CityContext';

export default function CitySelectorScreen() {
  const router = useRouter();
  const { city, setCity } = useCity();
  const [selected, setSelected] = useState(city);

  const goToNews = () => {
    setCity(selected);
    router.replace('/(tabs)/news');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>City Pulse</Text>
        <Text style={styles.subheading}>
          Pick a city to see the latest local news and alerts.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Choose your city</Text>
          {CITY_OPTIONS.map((option) => {
            const active = option === selected;
            return (
              <Pressable
                key={option}
                style={[styles.row, active && styles.rowActive]}
                onPress={() => setSelected(option)}>
                <Text style={[styles.city, active && styles.cityActive]}>{option}</Text>
                {active ? <Ionicons name="checkmark-circle" size={20} color="#0ea5e9" /> : null}
              </Pressable>
            );
          })}
        </View>

        <Pressable style={styles.cta} onPress={goToNews}>
          <Text style={styles.ctaText}>View city news</Text>
        </Pressable>

        <Link
          href="/(tabs)/alerts"
          asChild
          style={{ marginTop: 16, alignSelf: 'center' }}>
          <Pressable style={styles.secondary}>
            <Ionicons name="warning-outline" size={18} color="#0ea5e9" />
            <Text style={styles.secondaryText}>See emergency alerts</Text>
          </Pressable>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  container: {
    padding: 20,
    gap: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
  },
  subheading: {
    fontSize: 16,
    color: '#475569',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  rowActive: {
    backgroundColor: '#f0f9ff',
  },
  city: {
    fontSize: 16,
    color: '#0f172a',
  },
  cityActive: {
    fontWeight: '700',
    color: '#0284c7',
  },
  cta: {
    backgroundColor: '#0ea5e9',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#0ea5e9',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 2,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  secondary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  secondaryText: {
    color: '#0284c7',
    fontWeight: '700',
  },
});
