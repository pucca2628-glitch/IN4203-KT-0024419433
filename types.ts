export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number; // VND per night
  lat: number;
  lng: number;
  desc: string;
}

export interface Booking {
  id: string;
  homestay: Homestay;
  name: string;
  phone: string;
  breakfast: boolean;
  checkIn: Date;
  checkOut: Date;
}

// Screens of the app and the params each one receives
export type RootStackParamList = {
  Home: undefined;
  Detail: { homestay: Homestay };
  Booking: { homestay: Homestay };
  Tour: { homestay: Homestay; index: number };
  MyBookings: undefined;
  Map: undefined;
};
