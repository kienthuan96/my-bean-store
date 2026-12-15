import { PRODUCTS } from '../data/products';
import { ARTICLES } from '../data/articles';
import { ADDRESS_FULL, BRAND_NAME, PHONE_NUMBER, SITE_URL } from '../data/site';

export const dynamic = 'force-static';

/** Trang giới thiệu web cho các công cụ AI (ChatGPT, Claude, Perplexity...) đọc nhanh. */
export function GET() {
  const lines = [
    `# ${BRAND_NAME}`,
    '',
    `> Cửa hàng bán sỉ đậu, mè và đường phèn ở ${ADDRESS_FULL}. Mở cửa 7:00 đến 18:00 mỗi ngày. Gọi hoặc nhắn Zalo ${PHONE_NUMBER}. Giá sỉ tốt nhất cho đơn từ 50kg, phí ship báo theo địa chỉ. Giá ghi trên web là giá tham khảo, giá đúng ngày hỏi qua Zalo.`,
    '',
    '## Sản phẩm',
    '',
    ...PRODUCTS.map((p) => `- [${p.name}](${SITE_URL}/products/${p.id}): ${p.shortDesc} Giá tham khảo ${p.priceRange}.`),
    '',
    '## Bài kiến thức',
    '',
    ...ARTICLES.map((a) => `- [${a.title}](${SITE_URL}/kien-thuc/${a.slug}): ${a.description}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
