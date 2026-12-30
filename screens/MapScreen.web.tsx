import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { HOMESTAYS } from '../data/homestays';
import { useMyLocation } from '../hooks/useMyLocation';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { openDirections } from '../utils/directions';
import { distanceKm } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Map'>;

// react-native-maps không chạy trên web, nên web chỉ hiện danh sách kèm link Google Maps
export default function MapScreen(_: Props) {
  const { position, message } = useMyLocation();

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.list}
      data={HOMESTAYS}
      ListHeaderComponent={message !== '' ? <Text>{message}</Text> : undefined}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable style={styles.card} onPress={() => openDirections(item.lat, item.lng)}>
          <Text style={styles.name}>{item.name}</Text>
          {position && <Text>Cách bạn {distanceKm(position, item).toFixed(1)} km</Text>}
          <Text style={styles.link}>Chỉ đường trên Google Maps</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  list: { padding: space.md, gap: space.md },
  card: { padding: space.md, gap: space.sm, borderRadius: radius.card, backgroundColor: colors.card },
  name: { fontSize: 16, fontWeight: 'bold', color: colors.ink },
  link: { color: colors.brand },
});
