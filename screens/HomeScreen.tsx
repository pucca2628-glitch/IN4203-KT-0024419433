import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import HomestayCard from '../components/HomestayCard';
import { useBookings } from '../context/BookingContext';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const { bookings } = useBookings();

  // Lấy dữ liệu một lần khi mở màn hình
  useEffect(() => {
    fetchHomestays().then((data) => {
      setHomestays(data);
      setLoading(false);
    });
  }, []);

  // Lọc theo tên, không phân biệt hoa thường
  const results = homestays.filter((item) =>
    item.name.toLowerCase().includes(keyword.trim().toLowerCase()),
  );

  // Có rồi thì bỏ, chưa có thì thêm
  const toggleFavorite = (id: string) => {
    setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  };

  return (
    <View style={styles.container}>
      <View style={styles.menu}>
        <Pressable style={styles.menuButton} onPress={() => navigation.navigate('MyBookings')}>
          <Text style={styles.menuText}>Phòng đã đặt ({bookings.length})</Text>
        </Pressable>
        <Pressable style={styles.menuButton} onPress={() => navigation.navigate('Map')}>
          <Text style={styles.menuText}>Xem bản đồ</Text>
        </Pressable>
      </View>
      <TextInput
        style={styles.search}
        placeholder="Tìm theo tên"
        placeholderTextColor={colors.mute}
        value={keyword}
        onChangeText={setKeyword}
      />
      {loading ? (
        <ActivityIndicator size="large" color={colors.brand} />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy</Text>}
          renderItem={({ item }) => (
            <HomestayCard
              homestay={item}
              isFavorite={favoriteIds.includes(item.id)}
              onPress={() => navigation.navigate('Detail', { homestay: item })}
              onLongPress={() => toggleFavorite(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: space.md, gap: space.md, backgroundColor: colors.bg },
  search: { padding: space.md, borderRadius: radius.pill, backgroundColor: colors.card, color: colors.ink },
  list: { gap: space.md },
  menu: { flexDirection: 'row', gap: space.sm },
  menuButton: { flex: 1, padding: space.md, borderRadius: radius.pill, alignItems: 'center', backgroundColor: colors.brand },
  menuText: { fontWeight: 'bold', color: colors.card },
  empty: { textAlign: 'center', color: colors.mute },
});
