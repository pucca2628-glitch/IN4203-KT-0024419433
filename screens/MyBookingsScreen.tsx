import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatPrice } from '../components/HomestayCard';
import { useBookings } from '../context/BookingContext';
import { colors, radius, space } from '../theme';
import type { Booking, RootStackParamList } from '../types';
import { formatDate, nightsBetween } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'MyBookings'>;

export default function MyBookingsScreen({ navigation }: Props) {
  const { bookings, cancelBooking } = useBookings();
  // Đơn đang chờ xác nhận huỷ
  const [pending, setPending] = useState<Booking | null>(null);

  const confirmCancel = () => {
    if (pending) cancelBooking(pending.id);
    setPending(null);
  };

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.container}
        contentContainerStyle={styles.list}
        data={bookings}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Bạn chưa đặt phòng nào</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate('Detail', { homestay: item.homestay })}>
            <Text style={styles.name}>{item.homestay.name}</Text>
            <Text style={styles.mute}>{item.homestay.area}</Text>
              <Text style={styles.text}>Họ tên: {item.name}</Text>
            <Text style={styles.text}>Số điện thoại: {item.phone}</Text>
            <Text style={styles.text}>Ăn sáng: {item.breakfast ? 'Có' : 'Không'}</Text>
            <Text style={styles.text}>
              {formatDate(item.checkIn)} - {formatDate(item.checkOut)} ({nightsBetween(item.checkIn, item.checkOut)} đêm)
            </Text>
            <Text style={styles.price}>
              Tổng tiền: {formatPrice(nightsBetween(item.checkIn, item.checkOut) * item.homestay.price)}
            </Text>
            <Pressable style={styles.cancel} onPress={() => setPending(item)}>
              <Text style={styles.cancelText}>Huỷ đơn</Text>
            </Pressable>
          </Pressable>
        )}
      />

      <Modal visible={pending !== null} transparent animationType="fade" onRequestClose={() => setPending(null)}>
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.name}>Huỷ đơn đặt {pending?.homestay.name}?</Text>
            <Pressable style={styles.cancel} onPress={confirmCancel}>
              <Text style={styles.cancelText}>Huỷ đơn</Text>
            </Pressable>
            <Pressable style={styles.keep} onPress={() => setPending(null)}>
              <Text style={styles.text}>Giữ lại</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  list: { padding: space.md, gap: space.md },
  empty: { textAlign: 'center', color: colors.mute },
  card: { padding: space.md, gap: space.sm, borderRadius: radius.card, backgroundColor: colors.card },
  name: { fontSize: 18, fontWeight: 'bold', color: colors.ink },
  price: { fontWeight: 'bold', color: colors.brand },
  text: { color: colors.ink },
  mute: { color: colors.mute },
  cancel: { padding: space.md, borderRadius: radius.pill, alignItems: 'center', borderWidth: 1, borderColor: colors.accent },
  cancelText: { fontWeight: 'bold', color: colors.accent },
  keep: { padding: space.md, alignItems: 'center' },
  overlay: { flex: 1, justifyContent: 'center', padding: space.lg, backgroundColor: 'rgba(0,0,0,0.4)' },
  dialog: { padding: space.lg, gap: space.sm, borderRadius: radius.card, backgroundColor: colors.card },
});
