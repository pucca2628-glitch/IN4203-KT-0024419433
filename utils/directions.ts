import { Linking } from 'react-native';

// Mở Google Maps để chỉ đường tới một điểm
export function openDirections(lat: number, lng: number) {
  Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`);
}
