import Link from 'next/link';
import { ADDRESS_FULL, EMAIL, FACEBOOK_LINK, PHONE_NUMBER } from '../src/app/data/site';
import { ZaloButton } from './ContactButtons';

const FEATURED_PRODUCTS = [
  { id: 'dau-xanh-troc-vo', name: 'Đậu Xanh Tróc Vỏ' },
  { id: 'dau-den', name: 'Đậu Đen Xanh Lòng' },
  { id: 'dau-do', name: 'Đậu Đỏ Hạt Nhỏ' },
  { id: 'me-den', name: 'Mè Đen' },
  { id: 'duong-phen-quang-ngai', name: 'Đường Phèn Quảng Ngãi' },
];

const PURCHASE_POLICIES = [
  'Thanh toán khi nhận hàng (COD)',
  'Chính sách đổi trả linh hoạt',
  'Kiểm tra hàng trước khi thanh toán',
  'Lấy thử từ 20kg',
  'Giá sỉ tốt nhất cho đơn từ 50kg',
  'Phí ship báo theo địa chỉ',
  'Mở cửa 7:00 đến 18:00 mỗi ngày',
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__mast">Kho Nông Sản Đậu</p>
        <h2 className="footer__title">Thông tin liên hệ & chính sách</h2>

        <div className="footer__cells">
          {/* CỘT 1: THÔNG TIN KHO */}
          <div className="footer__cell footer__cell--contact">
            <address className="footer__address">
              <p>{ADDRESS_FULL}</p>
              <p>Hotline: {PHONE_NUMBER}</p>
              <p>Email: {EMAIL}</p>
            </address>
          </div>

          {/* CỘT 2: SẢN PHẨM NỔI BẬT */}
          <div className="footer__cell footer__cell--featured">
            <h3>Sản phẩm nổi bật</h3>
            <ul className="footer__list">
              {FEATURED_PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link href={`/products/${p.id}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CỘT 3: CHÍNH SÁCH */}
          <div className="footer__cell footer__cell--policy">
            <h3>Chính sách mua hàng</h3>
            <ul className="footer__list">
              {PURCHASE_POLICIES.map((policy) => (
                <li key={policy}>{policy}</li>
              ))}
            </ul>
          </div>

          {/* CỘT 4: MẠNG XÃ HỘI */}
          <div className="footer__cell footer__cell--social">
            <h3>Theo dõi chúng tôi</h3>
            <ZaloButton className="btn">Zalo</ZaloButton>
            <a className="btn" href={FACEBOOK_LINK} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <Link className="btn" href="/kien-thuc">Kiến thức chọn đậu</Link>
          </div>
        </div>

        {/* DÒNG BẢN QUYỀN */}
        <p className="footer__legal">Bản quyền © 2026 Kho Nông Sản Đậu Sạch.</p>
      </div>
    </footer>
  );
}
