/**
 * Chữ mô tả từng ảnh (alt): tả đúng cảnh trong ảnh để Google và người dùng trình đọc màn hình hiểu ảnh có gì.
 * Thêm ảnh mới vào /public/products thì thêm một dòng ở đây. Ảnh chưa có dòng nào sẽ dùng tên hàng hoặc tên bài.
 */
const IMAGE_ALTS: Record<string, string> = {
  '/products/dau-den-xanh-long-1.png': 'Đậu đen xanh lòng đựng trong chén gỗ, vỏ đen nứt lộ ruột xanh',
  '/products/dau-den-xanh-long-ngang.jpg': 'Hạt đậu đen xanh lòng nhìn gần, vỏ đen bóng nứt lộ ruột màu xanh',
  '/products/dau-den-xanh-long.png': 'Đậu đen xanh lòng đổ trên đĩa trắng',
  '/products/dau-do-hat-nho.png': 'Đậu đỏ hạt nhỏ màu đỏ thẫm, hạt đều, nhìn gần',
  '/products/dau-nanh-1.jpg': 'Ly sữa đậu nành đặt giữa đống hạt đậu nành vàng',
  '/products/dau-nanh.jpg': 'Hạt đậu nành vàng tròn đều đựng trong thúng',
  '/products/dau-phong-nau.jpg': 'Đậu phộng nấu hạt nhỏ đựng trong bao, có chén múc',
  '/products/dau-phong-rang-1.jpeg': 'Đậu phộng hạt to vỏ lụa hồng đựng trên đĩa',
  '/products/dau-phong-rang.jpeg': 'Hạt đậu phộng vỏ lụa hồng nhạt, nhìn gần',
  '/products/dau-trang-bi-1.jpeg': 'Hạt đậu trắng bi có chấm đen ở rốn hạt, nhìn gần',
  '/products/dau-trang-bi.jpeg': 'Đậu trắng bi đựng trên đĩa trắng',
  '/products/dau-trang-lagu-ngang.jpg': 'Đậu trắng hạt to dùng nấu lagu, đựng trong tô viền xanh',
  '/products/dau-trang-lagu.jpg': 'Tô đậu trắng hạt to dùng nấu lagu đặt trên bàn gỗ',
  '/products/dau-xanh-ca-co-vo-1.jpeg': 'Đậu xanh cà còn vỏ, hạt vỡ đôi màu xanh vàng, có muỗng múc',
  '/products/dau-xanh-ca-co-vo.jpg': 'Đậu xanh cà vỡ đôi, mặt hạt trắng ngà lẫn vỏ xanh',
  '/products/dau-xanh-hat.jpg': 'Đậu xanh nguyên hạt màu xanh tươi trên nền trắng',
  '/products/dau-xanh-hat.png': 'Hạt đậu xanh nguyên hạt còn vỏ xanh, nhìn gần',
  '/products/dau-xanh-troc-vo-1.jpg': 'Bàn tay bốc nắm đậu xanh tróc vỏ hạt vàng',
  '/products/dau-xanh-troc-vo-ngang.jpg': 'Hạt đậu xanh tróc vỏ màu vàng, nhìn gần',
  '/products/dau-xanh-troc-vo.jpg': 'Đậu xanh tróc vỏ (đậu xanh không vỏ) hạt vàng đều',
  '/products/duong-phen-quang-ngai-1.jpg': 'Cục đường phèn Quảng Ngãi màu vàng hổ phách, nhìn gần',
  '/products/duong-phen-quang-ngai.jpg': 'Đường phèn Quảng Ngãi dạng cục màu vàng đựng trong bao',
  '/products/me-den-1.jpeg': 'Mè đen hạt nhỏ đen bóng đựng trong tô thủy tinh',
  '/products/me-den.jpeg': 'Mè đen hạt đều đựng trong đĩa',
  '/products/me-trang-1.jpeg': 'Bàn tay bốc nắm mè trắng',
  '/products/me-trang.jpg': 'Mè trắng đổ trong thùng, có xẻng múc',
};

export function imageAlt(src: string, fallback: string): string {
  return IMAGE_ALTS[src] ?? fallback;
}
