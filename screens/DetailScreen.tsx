import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatPrice } from '../components/HomestayCard';
import { AMENITIES, photosOf } from '../data/photos';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  // Một chữ số thập phân
  const distance = distanceKm(homestay, SCHOOL).toFixed(1);
  const photos = photosOf(homestay.id);
  const openTour = (index: number) => navigation.navigate('Tour', { homestay, index });

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => openTour(0)}>
          <Image source={photos[0].source} style={styles.cover} />
          <Text style={styles.count}>{photos.length} ảnh</Text>
        </Pressable>
        <View style={styles.thumbs}>
          {photos.map((photo, i) => (
            <Pressable key={photo.label} style={styles.thumbBox} onPress={() => openTour(i)} accessibilityLabel={photo.label}>
              <Image source={photo.source} style={styles.thumb} />
            </Pressable>
          ))}
        </View>
        <View style={styles.card}>
          <Text style={styles.name}>{homestay.name}</Text>
          <Text style={styles.price}>{formatPrice(homestay.price)} / đêm</Text>
          <Text style={styles.text}>{homestay.desc}</Text>
          <Text style={styles.mute}>Cách Trường {distance} km</Text>
        </View>
        <Text style={styles.heading}>Tiện nghi</Text>
        <View style={styles.chips}>
          {(AMENITIES[homestay.id] ?? []).map((item) => (
            <Text key={item} style={styles.chip}>{item}</Text>
          ))}
        </View>
        <Text style={styles.mute}>* Thông tin mẫu, chưa được xác nhận</Text>
      </ScrollView>
      <View style={styles.actions}>
        <Pressable style={[styles.button, styles.outline]} onPress={() => openTour(0)}>
          <Text style={styles.outlineText}>Xem phòng trước khi đặt</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Booking', { homestay })}>
          <Text style={styles.buttonText}>Đặt phòng</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.md, gap: space.md },
  cover: { width: '100%', height: 'auto', aspectRatio: 3 / 2, borderRadius: radius.card },
  count: { position: 'absolute', right: 12, bottom: 12, paddingVertical: 6, paddingHorizontal: 12, borderRadius: radius.pill, overflow: 'hidden', backgroundColor: colors.ink, color: colors.card, fontSize: 12 },
  thumbs: { flexDirection: 'row', gap: space.sm },
  thumbBox: { flex: 1 },
  thumb: { width: '100%', height: 'auto', aspectRatio: 3 / 2, borderRadius: 10 },
  card: { padding: space.lg, gap: space.sm, borderRadius: radius.card, backgroundColor: colors.card },
  name: { fontSize: 24, fontWeight: 'bold', color: colors.ink },
  price: { fontSize: 18, fontWeight: 'bold', color: colors.brand },
  text: { color: colors.ink },
  mute: { color: colors.mute, fontSize: 12 },
  heading: { fontWeight: 'bold', color: colors.ink },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: { paddingVertical: space.sm, paddingHorizontal: 14, borderRadius: radius.pill, overflow: 'hidden', backgroundColor: colors.card, color: colors.ink },
  actions: { padding: space.md, gap: space.sm },
  button: { padding: space.md, borderRadius: radius.pill, alignItems: 'center', backgroundColor: colors.brand },
  buttonText: { fontWeight: 'bold', color: colors.card },
  outline: { borderWidth: 2, borderColor: colors.brand, backgroundColor: colors.card },
  outlineText: { fontWeight: 'bold', color: colors.brand },
});
