import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import DateField from '../components/DateField';
import { formatPrice } from '../components/HomestayCard';
import { useBookings } from '../context/BookingContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { addDays, formatDate, nightsBetween } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  const { addBooking } = useBookings();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const today = addDays(new Date(), 0);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(addDays(today, 1));
  const nights = nightsBetween(checkIn, checkOut);

  // Ngày trả phải sau ngày nhận ít nhất 1 đêm
  const changeCheckIn = (date: Date) => {
    setCheckIn(date);
    if (nightsBetween(date, checkOut) < 1) setCheckOut(addDays(date, 1));
  };

  // Kiểm tra form, hợp lệ thì mở Modal
  const handleSubmit = () => {
    const newNameError = name.trim() === '' ? 'Vui lòng nhập họ tên' : '';
    const newPhoneError = /^0\d{9}$/.test(phone) ? '' : 'Số điện thoại gồm 10 số, bắt đầu bằng 0';
    setNameError(newNameError);
    setPhoneError(newPhoneError);
    if (!newNameError && !newPhoneError) {
      setShowModal(true);
    }
  };

  // Lưu đơn vào danh sách rồi báo thành công
  const handleConfirm = () => {
    addBooking({ homestay, name: name.trim(), phone, breakfast, checkIn, checkOut });
    setSuccess(true);
  };

  const goHome = () => {
    setShowModal(false);
    navigation.popToTop();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{homestay.name}</Text>

      <TextInput
        style={styles.input}
        placeholder="Họ tên"
        placeholderTextColor={colors.mute}
        value={name}
        onChangeText={setName}
      />
      {nameError !== '' && <Text style={styles.error}>{nameError}</Text>}

      <TextInput
        style={styles.input}
        placeholder="Số điện thoại"
        placeholderTextColor={colors.mute}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      {phoneError !== '' && <Text style={styles.error}>{phoneError}</Text>}

      <DateField label="Ngày nhận phòng" value={checkIn} minimumDate={today} onChange={changeCheckIn} />
      <DateField label="Ngày trả phòng" value={checkOut} minimumDate={addDays(checkIn, 1)} onChange={setCheckOut} />
      <Text style={styles.text}>
        {nights} đêm · Tổng tiền: {formatPrice(nights * homestay.price)}
      </Text>

      <View style={styles.row}>
        <Text style={styles.text}>Có ăn sáng</Text>
        <Switch value={breakfast} onValueChange={setBreakfast} />
      </View>

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Đặt phòng</Text>
      </Pressable>

      {/* Nút Back của Android: đóng Modal, nếu đã đặt xong thì về danh sách */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={success ? goHome : () => setShowModal(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            {success ? (
              <>
                <Text style={styles.title}>Đặt phòng thành công!</Text>
                <Pressable style={styles.button} onPress={goHome}>
                  <Text style={styles.buttonText}>Về danh sách</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={styles.title}>Xác nhận đặt phòng</Text>
                <Text style={styles.text}>Homestay: {homestay.name}</Text>
                <Text style={styles.text}>Họ tên: {name.trim()}</Text>
                <Text style={styles.text}>Số điện thoại: {phone}</Text>
                <Text style={styles.text}>Ăn sáng: {breakfast ? 'Có' : 'Không'}</Text>
                <Text style={styles.text}>Nhận phòng: {formatDate(checkIn)}</Text>
                <Text style={styles.text}>Trả phòng: {formatDate(checkOut)}</Text>
                <Text style={styles.text}>Tổng tiền: {formatPrice(nights * homestay.price)}</Text>
                <View style={styles.row}>
                  <Pressable style={styles.cancel} onPress={() => setShowModal(false)}>
                    <Text style={styles.text}>Huỷ</Text>
                  </Pressable>
                  <Pressable style={styles.button} onPress={handleConfirm}>
                    <Text style={styles.buttonText}>Đồng ý</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: space.md, gap: space.sm, backgroundColor: colors.bg },
  title: { fontSize: 20, fontWeight: 'bold', color: colors.ink },
  input: { padding: space.md, borderRadius: radius.card, backgroundColor: colors.card, color: colors.ink },
  error: { color: colors.accent },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: space.sm },
  text: { color: colors.ink },
  button: {
    paddingVertical: space.md,
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    alignItems: 'center',
    backgroundColor: colors.brand,
  },
  buttonText: { fontWeight: 'bold', color: colors.card },
  cancel: { padding: space.md },
  // Nền mờ phía sau hộp thoại
  overlay: { flex: 1, justifyContent: 'center', padding: space.lg, backgroundColor: 'rgba(0,0,0,0.4)' },
  dialog: { padding: space.lg, gap: space.sm, borderRadius: radius.card, backgroundColor: colors.card },
});
