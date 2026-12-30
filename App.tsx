import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BookingProvider } from './context/BookingContext';
import BookingScreen from './screens/BookingScreen';
import DetailScreen from './screens/DetailScreen';
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import MyBookingsScreen from './screens/MyBookingsScreen';
import TourScreen from './screens/TourScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <BookingProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Homestay - 0024419433' }} />
          <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
          <Stack.Screen name="Tour" component={TourScreen} options={{ title: 'Xem phòng' }} />
          <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt phòng' }} />
          <Stack.Screen name="MyBookings" component={MyBookingsScreen} options={{ title: 'Phòng đã đặt' }} />
          <Stack.Screen name="Map" component={MapScreen} options={{ title: 'Bản đồ' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </BookingProvider>
  );
}
