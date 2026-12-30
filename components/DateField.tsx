import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import { formatDate } from '../utils/date';

export interface DateFieldProps {
  label: string;
  value: Date;
  minimumDate: Date;
  onChange: (date: Date) => void;
}

export default function DateField({ label, value, minimumDate, onChange }: DateFieldProps) {
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Pressable style={styles.field} onPress={() => setOpen(!open)}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{formatDate(value)}</Text>
      </Pressable>
      {open && (
        <DateTimePicker
          value={value}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          minimumDate={minimumDate}
          onValueChange={(_, date) => {
            setOpen(false);
            onChange(date);
          }}
          onDismiss={() => setOpen(false)}
        />
      )}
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
  value: { fontWeight: 'bold', color: colors.ink },
});
