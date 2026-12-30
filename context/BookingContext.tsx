import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Booking } from '../types';

interface BookingStore {
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id'>) => void;
  cancelBooking: (id: string) => void;
}

const BookingContext = createContext<BookingStore | null>(null);

// Giữ danh sách phòng đã đặt cho mọi màn hình (mất khi tắt ứng dụng)
export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Đơn mới nhất nằm trên cùng
  const addBooking = (booking: Omit<Booking, 'id'>) => {
    setBookings((list) => [{ ...booking, id: `b${Date.now()}` }, ...list]);
  };

  const cancelBooking = (id: string) => {
    setBookings((list) => list.filter((item) => item.id !== id));
  };

  return <BookingContext.Provider value={{ bookings, addBooking, cancelBooking }}>{children}</BookingContext.Provider>;
}

export function useBookings(): BookingStore {
  const store = useContext(BookingContext);
  if (!store) throw new Error('useBookings phải nằm trong BookingProvider');
  return store;
}
