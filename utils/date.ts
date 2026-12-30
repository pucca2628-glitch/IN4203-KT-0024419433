// Ngày lúc 0 giờ, cộng thêm số ngày nếu cần
export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function nightsBetween(checkIn: Date, checkOut: Date): number {
  return Math.round((addDays(checkOut, 0).getTime() - addDays(checkIn, 0).getTime()) / 86400000);
}

// dd/mm/yyyy
export function formatDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}
