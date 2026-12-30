import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { formatPrice } from '../components/HomestayCard';
import { HOMESTAYS } from '../data/homestays';
import { useMyLocation } from '../hooks/useMyLocation';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';
import { openDirections } from '../utils/directions';
import { distanceKm, SCHOOL } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Map'>;

// Vùng bản đồ đủ rộng để thấy cả 6 homestay
const REGION = { latitude: 10.41, longitude: 105.68, latitudeDelta: 0.35, longitudeDelta: 0.45 };

export default function MapScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<Homestay | null>(null);
  const { position, message } = useMyLocation();

  return (
    <View style={styles.container}>
      {message !== '' && <Text style={styles.notice}>{message}</Text>}
      <MapView style={styles.map} initialRegion={REGION} showsUserLocation={position !== null} showsMyLocationButton>
        <Marker coordinate={{ latitude: SCHOOL.lat, longitude: SCHOOL.lng }} title="Trường ĐH Đồng Tháp" pinColor="blue" />
        {HOMESTAYS.map((item) => (
          <Marker
            key={item.id}
            coordinate={{ latitude: item.lat, longitude: item.lng }}
            title={item.name}
            onPress={() => setSelected(item)}
          />
        ))}
      </MapView>

      {selected && (
        <View style={styles.card}>
          <Text style={styles.name}>{selected.name}</Text>
          <Text style={styles.text}>
            {formatPrice(selected.price)} · Cách Trường {distanceKm(selected, SCHOOL).toFixed(1)} km
          </Text>
          {position && <Text style={styles.text}>Cách bạn {distanceKm(position, selected).toFixed(1)} km</Text>}
          <View style={styles.row}>
            <Pressable style={styles.button} onPress={() => navigation.navigate('Detail', { homestay: selected })}>
              <Text style={styles.buttonText}>Chi tiết</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() => openDirections(selected.lat, selected.lng)}>
              <Text style={styles.buttonText}>Chỉ đường</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  map: { flex: 1 },
  notice: { padding: space.sm, textAlign: 'center', color: colors.mute },
  card: { padding: space.md, gap: space.sm, backgroundColor: colors.card },
  name: { fontSize: 18, fontWeight: 'bold', color: colors.ink },
  text: { color: colors.mute },
  row: { flexDirection: 'row', gap: space.sm },
  button: { flex: 1, padding: space.md, borderRadius: radius.pill, alignItems: 'center', backgroundColor: colors.brand },
  buttonText: { fontWeight: 'bold', color: colors.card },
});
