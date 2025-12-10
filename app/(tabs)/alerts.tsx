import { FlatList, SafeAreaView, Text, View } from 'react-native';

import { AlertCard } from '@/components/AlertCard';
import { ALERTS } from '@/constants/alerts';

export default function EmergencyAlertsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <FlatList
        contentContainerStyle={{ padding: 16, gap: 12 }}
        data={ALERTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AlertCard alert={item} />}
        ListHeaderComponent={
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#0f172a' }}>
              Emergency Alerts
            </Text>
            <Text style={{ color: '#6b7280', marginTop: 4 }}>
              Stay informed about urgent notices in your city.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
