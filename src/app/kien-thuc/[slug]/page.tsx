import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ARTICLES, ARTICLE_CTA, getArticle } from '../../data/articles';
import { PRODUCTS } from '../../data/products';
import { BRAND_NAME, SITE_URL } from '../../data/site';
import JsonLd from '../../../../components/JsonLd';
import RichText from '../../lib/richText';
import { imageAlt } from '../../data/imageAlts';
import { buildFaqJsonLd, formatDateVi } from '../../lib/seo';
import { PhoneButton, ZaloButton } from '../../../../components/ContactButtons';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${SITE_URL}/kien-thuc/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type: 'article',
      locale: 'vi_VN',
      url,
      siteName: BRAND_NAME,
      title: article.title,
      description: article.description,
      publishedTime: article.published,
      modifiedTime: article.updated ?? article.published,
      images: [{ url: article.image }],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `${SITE_URL}/kien-thuc/${article.slug}`;
  const products = PRODUCTS.filter((p) => article.productIds.includes(p.id));
  // Bài liên quan: ưu tiên bài chung nhiều loại hàng nhất, rồi đến bài mới hơn.
  const related = ARTICLES.map((a, order) => ({
    a,
    order,
    shared: a.productIds.filter((id) => article.productIds.includes(id)).length,
  }))
    .filter((x) => x.a.slug !== article.slug && x.shared > 0)
    .sort((x, y) => y.shared - x.shared || y.order - x.order)
    .slice(0, 4)
    .map((x) => x.a);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Kiến thức', item: `${SITE_URL}/kien-thuc` },
      { '@type': 'ListItem', position: 3, name: article.title, item: url },
    ],
  };

  return (
    <main id="main">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {article.faq.length > 0 && <JsonLd data={buildFaqJsonLd(article.faq)} />}

      <nav className="crumbs" aria-label="Đường dẫn">
        <ol className="wrap crumbs__list">
          <li><Link href="/">Trang chủ</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/kien-thuc">Kiến thức</Link></li>
          <li aria-hidden="true">/</li>
          <li className="crumbs__here" aria-current="page">{article.title}</li>
        </ol>
      </nav>

      <article className="section">
        <div className="wrap post">
          <h1 className="post__title">{article.title}</h1>
          <p className="post__meta">
            Đăng ngày <time dateTime={article.published}>{formatDateVi(article.published)}</time>
            {article.updated && (
              <>
                {' · '}Cập nhật <time dateTime={article.updated}>{formatDateVi(article.updated)}</time>
              </>
            )}
          </p>

          <div className="frame post__photo">
            <Image
              src={article.image}
              alt={imageAlt(article.image, article.title)}
              width={800}
              height={600}
              sizes="(max-width: 760px) 100vw, 720px"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {article.intro.map((text, idx) => (
            <p className="post__lead" key={idx}><RichText text={text} /></p>
          ))}

          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text, idx) => (
                <p key={idx}><RichText text={text} /></p>
              ))}
            </section>
          ))}

          <section>
            <h2>Câu hỏi thường gặp</h2>
            {article.faq.map((item) => (
              <div className="post__faq" key={item.question}>
                <h3>{item.question}</h3>
                <p><RichText text={item.answer} /></p>
              </div>
            ))}
          </section>

          <aside className="post__cta" aria-label="Mua đậu sỉ">
            <h2>Mua đậu sỉ ở Chợ Lớn</h2>
            <p>{article.ctaLead}</p>
            {ARTICLE_CTA.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
            {products.length > 0 && (
              <p>
                Xem hàng:{' '}
                {products.map((p, idx) => (
                  <span key={p.id}>
                    {idx > 0 && ', '}
                    <Link href={`/products/${p.id}`}>{p.name}</Link>
                  </span>
                ))}
              </p>
            )}
            <div className="post__acts">
              <ZaloButton className="btn btn--ink">Nhắn Zalo báo giá</ZaloButton>
              <PhoneButton className="btn">Gọi 0933650317</PhoneButton>
            </div>
          </aside>

          {related.length > 0 && (
            <nav className="related" aria-label="Bài liên quan">
              <h2>Bài liên quan</h2>
              <ul className="related__list">
                {related.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/kien-thuc/${a.slug}`}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <p className="back">
            <Link href="/kien-thuc">Xem các bài kiến thức khác</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
