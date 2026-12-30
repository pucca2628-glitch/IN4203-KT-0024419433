import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

interface Point {
  lat: number;
  lng: number;
}

// Xin quyền rồi lấy vị trí hiện tại một lần
export function useMyLocation() {
  const [position, setPosition] = useState<Point | null>(null);
  const [message, setMessage] = useState('Đang lấy vị trí của bạn...');

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setMessage('Bạn chưa cho phép truy cập vị trí');
          return;
        }
        const { coords } = await Location.getCurrentPositionAsync({});
        setPosition({ lat: coords.latitude, lng: coords.longitude });
        setMessage('');
      } catch {
        setMessage('Không lấy được vị trí, hãy kiểm tra GPS');
      }
    })();
  }, []);

  return { position, message };
}
