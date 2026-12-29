import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MEDIA } from '../data/media';
import { BLOG_ARTICLES, getBlogBySlug } from '../data/blogData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { CtaBanner } from '../components/CtaBanner';
import { PageShell, Reveal } from '../components/MotionPrimitives';
import { NotFoundPage } from './NotFoundPage';
import './Subpages.css';

export function BlogArticlePage() {
  const { slug } = useParams();
  const article = getBlogBySlug(slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = BLOG_ARTICLES.filter((item) => item.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <PageShell>
      <article className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div className="ec-article-shell">
              <Link
                to="/blog"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 100,
                  backgroundColor: 'var(--ec-stone)',
                  color: 'var(--ec-ink)',
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                <ArrowLeft size={14} />
                <span>All Articles</span>
              </Link>

              <span className="ec-blog-card__cat" style={{ border: '1px solid var(--ec-border-light)' }}>
                {article.category}
              </span>

              <h1 style={{ color: 'var(--ec-ink)', maxWidth: 820 }}>
                {article.title}
              </h1>

              <p style={{ fontSize: 17, maxWidth: 640 }}>{article.subtitle}</p>

              <div style={{ fontSize: 13, color: 'var(--ec-muted)' }}>
                {article.author} &bull; {article.publishedAt} &bull;{' '}
                {article.readTime}
              </div>
            </div>

            <div className="ec-article-cover">
              <img src={article.coverImage} alt={article.title} />
            </div>
          </Reveal>

          <Reveal>
            <div className="ec-article-body">
              {article.sections.map((sec) => (
                <section
                  key={sec.heading}
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <h2 style={{ color: 'var(--ec-ink)', fontSize: 32 }}>
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p} style={{ fontSize: 16, lineHeight: 1.7 }}>
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b) => (
                        <li key={b} style={{ fontSize: 15, lineHeight: 1.65 }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div
                style={{
                  padding: '20px 24px',
                  borderRadius: 20,
                  backgroundColor: 'var(--ec-stone)',
                  border: '1px solid var(--ec-border-light)',
                  fontSize: 14,
                  color: 'var(--ec-body)',
                }}
              >
                {article.disclaimer}
              </div>
            </div>
          </Reveal>
        </div>
      </article>

      {/* KEEP READING */}
      <section className="ec-page-wrap" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="ec-inner">
          <Reveal>
            <div className="ec-section-head">
              <div className="ec-section-head__left">
                <EyebrowBadge label="KEEP READING" tone="light" dot="ink" />
                <TwoToneHeading
                  as="h2"
                  lead="More Guides"
                  muted="from the Journal"
                />
              </div>
            </div>
          </Reveal>

          <div className="ec-grid-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="ec-blog-card"
              >
                <div className="ec-blog-card__thumb">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
                <div className="ec-blog-card__body">
                  <span className="ec-blog-card__cat">{item.category}</span>
                  <h4 style={{ color: 'var(--ec-ink)' }}>{item.title}</h4>
                  <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                    {item.excerpt}
                  </p>
                </div>
                <div
                  style={{
                    padding: '0 12px',
                    fontSize: 13,
                    fontWeight: 500,
                    color: 'var(--ec-muted)',
                  }}
                >
                  {item.readTime}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        image={MEDIA.ctaEngineer}
        eyebrow="TALK TO US"
        headingLead="Have Questions About"
        headingMuted="Your Own Property?"
        description="Book a free introductory review to walk through roof readiness, utility usage, and tailored solar options."
        ctaLabel="Get a Free Solar Quote"
        ctaTo="/contact"
      />
    </PageShell>
  );
}
