import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { MEDIA } from '../data/media';
import { BLOG_ARTICLES, BLOG_TOPICS } from '../data/blogData';
import { EyebrowBadge } from '../components/EyebrowBadge';
import { TwoToneHeading } from '../components/TwoToneHeading';
import { PillButton } from '../components/PillButton';
import { CharBlurReveal } from '../components/TextAnimations';
import {
  PageShell,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import './HomePage.css';
import './Subpages.css';

export function BlogPage() {
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filteredArticles =
    selectedTopic === 'ALL'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter(
          (a) => a.category.toLowerCase() === selectedTopic.toLowerCase()
        );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <PageShell>
      {/* 1. HERO */}
      <section className="ec-page-wrap">
        <div className="ec-subhero">
          <img
            src={MEDIA.blogHero}
            alt="Solar architectural rooftop journal"
            className="ec-subhero__bg"
          />
          <div className="ec-subhero__scrim" />

          <div className="ec-subhero__top">
            <EyebrowBadge
              label="THE ECOVANTA JOURNAL"
              tone="dark"
              dot="lime"
              trigger="mount"
            />
            <span className="ec-glass-chip ec-glass-frost">
              <span className="ec-pulse-dot" />
              <span>Plain-English Solar Guides</span>
            </span>
          </div>

          <div className="ec-subhero__bottom">
            <TwoToneHeading
              as="h1"
              lead="Clear Answers"
              muted="for Your Solar Journey"
              italicWord="Answers"
              tone="dark"
              trigger="mount"
            />
            <div className="ec-subhero__right">
              <CharBlurReveal
                as="p"
                text="Practical guides on roof readiness, battery storage, reading proposals, and choosing the right solar timeline for your property."
                className="ec-subhero__desc"
                trigger="mount"
                delay={0.2}
                slideY={8}
                staggerMs={8}
              />
              <PillButton
                label="Browse Articles"
                href="#articles"
                variant="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TOPIC PILLS + 4-COLUMN ARTICLE GRID */}
      <section id="articles" className="ec-page-wrap ec-section">
        <div className="ec-inner">
          <Reveal>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--ec-ink)',
                }}
              >
                Topics we cover:
              </span>

              <div
                className="ec-filter-row"
                style={{ marginBottom: 0 }}
                role="tablist"
                aria-label="Filter articles by topic"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedTopic === 'ALL'}
                  className={`ec-filter-pill ${
                    selectedTopic === 'ALL' ? 'ec-filter-pill--active' : ''
                  }`}
                  onClick={() => setSelectedTopic('ALL')}
                >
                  All Topics
                </button>
                {BLOG_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    role="tab"
                    aria-selected={selectedTopic === topic}
                    className={`ec-filter-pill ${
                      selectedTopic === topic ? 'ec-filter-pill--active' : ''
                    }`}
                    onClick={() => setSelectedTopic(topic)}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {filteredArticles.length === 0 ? (
            <div
              className="ec-tone-card ec-tone-card--stone"
              style={{ textAlign: 'center', alignItems: 'center' }}
            >
              <h4>More {selectedTopic} guides coming soon</h4>
              <p>
                Explore all published articles while we prepare new field
                notes for this topic.
              </p>
              <PillButton
                label="Show All Articles"
                onClick={() => setSelectedTopic('ALL')}
                variant="dark"
              />
            </div>
          ) : (
            <StaggerGrid className="ec-grid-4">
              {filteredArticles.map((article) => (
                <StaggerItem key={article.slug}>
                  <Link
                    to={`/blog/${article.slug}`}
                    className="ec-blog-card"
                  >
                    <div className="ec-blog-card__thumb">
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        loading="lazy"
                      />
                    </div>

                    <div className="ec-blog-card__body">
                      <span className="ec-blog-card__cat">
                        {article.category}
                      </span>
                      <h4 style={{ color: 'var(--ec-ink)' }}>
                        {article.title}
                      </h4>
                      <p style={{ fontSize: 14, lineHeight: 1.55 }}>
                        {article.excerpt}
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
                      {article.readTime}
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>

      {/* 3. NEWSLETTER SECTION */}
      <section className="ec-page-wrap" style={{ paddingBottom: 32 }}>
        <Reveal>
          <div className="ec-newsletter-box">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <EyebrowBadge label="NEWSLETTER" tone="dark" dot="lime" />
              <TwoToneHeading
                as="h2"
                lead="Get Practical"
                muted="Energy Tips"
                tone="dark"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {subscribed ? (
                <div
                  className="ec-glass-lime"
                  style={{
                    padding: '16px 20px',
                    borderRadius: 18,
                    color: 'var(--ec-white)',
                    fontSize: 14,
                  }}
                >
                  Thanks for subscribing. You’ll receive seasonal solar planning
                  notes from Ecovanta.
                </div>
              ) : (
                <form className="ec-newsletter-form" onSubmit={handleSubscribe}>
                  <input
                    id="blog-newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Your email address"
                    className="ec-newsletter-input"
                  />
                  <PillButton
                    label="Subscribe"
                    type="submit"
                    variant="light"
                  />
                </form>
              )}

              <p style={{ fontSize: 13, color: 'var(--ec-white-muted)' }}>
                We’ll only use your email to send these updates. Read our{' '}
                <Link
                  to="/privacy-policy"
                  style={{
                    color: 'var(--ec-white)',
                    textDecoration: 'underline',
                  }}
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
