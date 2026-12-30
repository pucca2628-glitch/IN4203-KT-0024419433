import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRef, useState } from 'react';
import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatPrice } from '../components/HomestayCard';
import { photosOf, type Photo } from '../data/photos';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Tour'>;

export default function TourScreen({ route, navigation }: Props) {
  const { homestay, index: start } = route.params;
  const photos = photosOf(homestay.id);
  const width = useWindowDimensions().width - space.md * 2;
  const list = useRef<FlatList<Photo>>(null);
  const [index, setIndex] = useState(start);

  // Đi vòng: hết ảnh cuối thì về ảnh đầu
  const goTo = (i: number) => {
    const next = (i + photos.length) % photos.length;
    setIndex(next);
    list.current?.scrollToIndex({ index: next });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.chips}>
          {photos.map((photo, i) => (
            <Pressable key={photo.label} style={[styles.chip, i === index && styles.chipOn]} onPress={() => goTo(i)}>
              <Text style={i === index ? styles.chipTextOn : styles.chipText}>{photo.label}</Text>
            </Pressable>
          ))}
        </View>
        <FlatList
          ref={list}
          style={{ width, flexGrow: 0 }}
          data={photos}
          keyExtractor={(item) => item.label}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={start}
          getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
          onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
          renderItem={({ item }) => (
            <Image source={item.source} style={{ width, height: (width * 2) / 3, borderRadius: radius.card }} />
          )}
        />
        <View style={styles.pager}>
          <Pressable style={styles.arrow} onPress={() => goTo(index - 1)} accessibilityLabel="Ảnh trước">
            <Text style={styles.arrowText}>‹</Text>
          </Pressable>
          <View style={styles.dots}>
            {photos.map((photo, i) => (
              <View key={photo.label} style={[styles.dot, i === index && styles.dotOn]} />
            ))}
          </View>
          <Pressable style={styles.arrow} onPress={() => goTo(index + 1)} accessibilityLabel="Ảnh sau">
            <Text style={styles.arrowText}>›</Text>
          </Pressable>
        </View>
        <View style={styles.card}>
          <Text style={styles.title}>{photos[index].label}</Text>
          <Text style={styles.chipText}>{photos[index].note}</Text>
        </View>
        <Text style={styles.mute}>Hình minh họa. * Thông tin mẫu.</Text>
      </ScrollView>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Booking', { homestay })}>
        <Text style={styles.buttonText}>Đặt phòng · {formatPrice(homestay.price)} / đêm</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.md, gap: space.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: { paddingVertical: space.sm, paddingHorizontal: 14, borderRadius: radius.pill, backgroundColor: colors.card },
  chipOn: { backgroundColor: colors.ink },
  chipText: { color: colors.ink },
  chipTextOn: { color: colors.card },
  pager: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  arrow: { width: 48, height: 48, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
  arrowText: { fontSize: 24, color: colors.ink },
  dots: { flexDirection: 'row', gap: space.sm },
  dot: { width: 8, height: 8, borderRadius: radius.pill, backgroundColor: colors.mute, opacity: 0.35 },
  dotOn: { opacity: 1, backgroundColor: colors.brand },
  card: { padding: space.md, gap: space.sm, borderRadius: radius.card, backgroundColor: colors.card },
  title: { fontWeight: 'bold', color: colors.ink },
  mute: { fontSize: 12, color: colors.mute },
  button: { margin: space.md, padding: space.md, borderRadius: radius.pill, alignItems: 'center', backgroundColor: colors.brand },
  buttonText: { fontWeight: 'bold', color: colors.card },
});
