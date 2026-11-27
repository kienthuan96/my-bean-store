import Link from 'next/link';
import type { Metadata } from 'next';
import { ARTICLES } from '../data/articles';
import { BRAND_NAME, SITE_URL } from '../data/site';

export const metadata: Metadata = {
  title: 'Kiến thức chọn đậu và nấu đậu cho quán, tiệm bánh',
  description:
    'Cách chọn đậu xanh làm giá đỗ, đậu đỏ nấu chè, đậu nành làm sữa và đậu hũ, đậu xanh tróc vỏ làm nhân bánh. Chia sẻ từ Kho Nông Sản Đậu, Chợ Lớn.',
  alternates: { canonical: `${SITE_URL}/kien-thuc` },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: `${SITE_URL}/kien-thuc`,
    siteName: BRAND_NAME,
    title: 'Kiến thức chọn đậu và nấu đậu',
  },
};

export default function KnowledgePage() {
  return (
    <main id="main">
      <nav className="crumbs" aria-label="Đường dẫn">
        <ol className="wrap crumbs__list">
          <li><Link href="/">Trang chủ</Link></li>
          <li aria-hidden="true">/</li>
          <li className="crumbs__here" aria-current="page">Kiến thức</li>
        </ol>
      </nav>

      <section className="section">
        <div className="wrap post">
          <h1 className="post__title">Kiến thức chọn đậu và nấu đậu</h1>
          <p className="post__lead">
            Kho Nông Sản Đậu ghi lại cách chọn hạt và cách nấu mà khách sỉ hay hỏi. Mỗi bài dành cho một nghề: làm giá đỗ, nấu chè, làm đậu hũ, làm bánh.
          </p>

          <ul className="post__list">
            {ARTICLES.map((article) => (
              <li key={article.slug}>
                <h2><Link href={`/kien-thuc/${article.slug}`}>{article.title}</Link></h2>
                <p>{article.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
