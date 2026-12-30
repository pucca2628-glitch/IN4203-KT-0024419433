import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { DateFieldProps } from './DateField';

// yyyy-mm-dd theo giờ máy
const toInput = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// Bộ chọn ngày ở trên không chạy trên web, nên dùng ô ngày của trình duyệt
export default function DateField({ label, value, minimumDate, onChange }: DateFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <input
        type="date"
        aria-label={label}
        value={toInput(value)}
        min={toInput(minimumDate)}
        onChange={(e) => {
          const [y, m, d] = e.target.value.split('-').map(Number);
          const date = new Date(y, m - 1, d);
          if (e.target.value && date >= minimumDate) onChange(date);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  label: { color: colors.mute },
});
