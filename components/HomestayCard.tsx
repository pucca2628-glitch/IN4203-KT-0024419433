import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { coverOf } from '../data/photos';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
  isFavorite: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

// Đổi 350000 thành "350.000 đ"
export function formatPrice(price: number): string {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
}

export default function HomestayCard({ homestay, isFavorite, onPress, onLongPress }: HomestayCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress} onLongPress={onLongPress}>
      <Image source={coverOf(homestay.id)} style={styles.photo} />
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name}>
            {homestay.name}
            {isFavorite && <Text style={styles.heart}> ♥</Text>}
          </Text>
          <Text style={styles.area}>{homestay.area}</Text>
        </View>
        <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: space.sm,
    padding: space.sm,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  photo: { width: '100%', height: 'auto', aspectRatio: 16 / 9, borderRadius: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingHorizontal: space.sm },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: colors.ink },
  heart: { color: colors.accent },
  area: { color: colors.mute },
  price: { fontWeight: 'bold', color: colors.ink },
});
