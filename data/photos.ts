import type { ImageSourcePropType } from 'react-native';

export interface Photo {
  label: string;
  note: string;
  source: ImageSourcePropType;
}

// Ảnh của từng homestay theo thứ tự: bên ngoài, phòng ngủ, phòng tắm.
// Muốn đổi ảnh thì ghi đè file cùng tên trong assets/homestays
const FILES: Record<string, ImageSourcePropType[]> = {
  h1: [
    require('../assets/homestays/h1-ngoai.png'),
    require('../assets/homestays/h1-ngu.png'),
    require('../assets/homestays/h1-tam.png'),
  ],
  h2: [
    require('../assets/homestays/h2-ngoai.png'),
    require('../assets/homestays/h2-ngu.png'),
    require('../assets/homestays/h2-tam.png'),
  ],
  h3: [
    require('../assets/homestays/h3-ngoai.png'),
    require('../assets/homestays/h3-ngu.png'),
    require('../assets/homestays/h3-tam.png'),
  ],
  h4: [
    require('../assets/homestays/h4-ngoai.png'),
    require('../assets/homestays/h4-ngu.png'),
    require('../assets/homestays/h4-tam.png'),
  ],
  h5: [
    require('../assets/homestays/h5-ngoai.png'),
    require('../assets/homestays/h5-ngu.png'),
    require('../assets/homestays/h5-tam.png'),
  ],
  h6: [
    require('../assets/homestays/h6-ngoai.png'),
    require('../assets/homestays/h6-ngu.png'),
    require('../assets/homestays/h6-tam.png'),
  ],
};

export const coverOf = (id: string) => (FILES[id] ?? FILES.h1)[0];

export function photosOf(id: string): Photo[] {
  const [outside, bedroom, bathroom] = FILES[id] ?? FILES.h1;
  return [
    { label: 'Bên ngoài', note: 'Mặt trước homestay.', source: outside },
    { label: 'Phòng ngủ', note: '1 giường đôi, có cửa sổ.*', source: bedroom },
    { label: 'Phòng tắm', note: 'Vòi sen và bồn rửa.*', source: bathroom },
  ];
}

// Dấu * là dữ liệu mẫu, chưa được xác nhận
export const AMENITIES: Record<string, string[]> = {
  h1: ['Xe đạp cho mượn', 'Nhìn ra hồ sen', 'Wi-Fi*', 'Máy lạnh*'],
  h2: ['Bữa tối theo yêu cầu', 'Giữa vườn xoài', 'Wi-Fi*'],
  h3: ['Sân thượng', 'Gần làng hoa', 'Wi-Fi*'],
  h4: ['Sát bờ sông', 'Wi-Fi*', 'Máy lạnh*'],
  h5: ['Giữa đồng lúa', 'Hợp nhóm bạn', 'Wi-Fi*'],
  h6: ['Bếp chung', 'Chỗ để xe', 'Wi-Fi*'],
};
